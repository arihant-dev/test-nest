import { MigrationInterface, QueryRunner } from "typeorm";

export class CoursesTeacherRelation1777884187700 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "course" ADD "teacherId" integer`
        );
        await queryRunner.query(
            `ALTER TABLE "course" ADD CONSTRAINT "FK_course_teacher" FOREIGN KEY ("teacherId") REFERENCES "teacher"("id") ON DELETE CASCADE ON UPDATE NO ACTION`
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "course" DROP CONSTRAINT "FK_course_teacher"`
        );
        await queryRunner.query(
            `ALTER TABLE "course" DROP COLUMN "teacherId"`
        );
    }

}
