"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const transaction_entity_1 = require("./entities/transaction.entity");
const user_entity_1 = require("../users/entities/user.entity");
const task_entity_1 = require("../tasks/entities/task.entity");
let PaymentsService = class PaymentsService {
    transactionsRepository;
    dataSource;
    constructor(transactionsRepository, dataSource) {
        this.transactionsRepository = transactionsRepository;
        this.dataSource = dataSource;
    }
    async fundEscrowForTask(taskId, taskerId, amount) {
        const tx = this.transactionsRepository.create({
            amount: amount,
            type: transaction_entity_1.TransactionType.ESCROW,
            status: transaction_entity_1.TransactionStatus.PENDING,
            paymentMethod: 'QRIS',
            task: { id: taskId },
            user: { id: taskerId },
            externalReferenceId: `QRIS-${Date.now()}`
        });
        return this.transactionsRepository.save(tx);
    }
    async releaseEscrow(taskId, runnerId) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const escrowTx = await queryRunner.manager.findOne(transaction_entity_1.Transaction, {
                where: { task: { id: taskId }, type: transaction_entity_1.TransactionType.ESCROW, status: transaction_entity_1.TransactionStatus.SUCCESS }
            });
            if (!escrowTx)
                throw new common_1.BadRequestException('No successful escrow found for this task');
            const runner = await queryRunner.manager.findOne(user_entity_1.User, { where: { id: runnerId } });
            if (!runner)
                throw new common_1.BadRequestException('Runner not found');
            runner.walletBalance = Number(runner.walletBalance) + Number(escrowTx.amount);
            await queryRunner.manager.save(runner);
            const releaseTx = queryRunner.manager.create(transaction_entity_1.Transaction, {
                amount: escrowTx.amount,
                type: transaction_entity_1.TransactionType.RELEASE,
                status: transaction_entity_1.TransactionStatus.SUCCESS,
                task: { id: taskId },
                user: { id: runnerId },
            });
            await queryRunner.manager.save(releaseTx);
            await queryRunner.manager.update(task_entity_1.Task, taskId, { status: task_entity_1.TaskStatus.COMPLETED });
            await queryRunner.commitTransaction();
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map