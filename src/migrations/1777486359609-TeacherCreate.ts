import { MigrationInterface, QueryRunner } from "typeorm";

export class TeacherCreate1777486359609 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "teacher" (
                "id" SERIAL NOT NULL, 
                "name" VARCHAR NOT NULL,
                CONSTRAINT "PK_teacher_id" PRIMARY KEY ("id")
            )`
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DROP TABLE "teacher";`
        );
    }

}
