import { Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Student } from "../../students/entities/student.entity";
import { Teacher } from "../../teacher/entities/teacher.entity";

@Entity()
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @ManyToMany(() => Student, (student) => student.courses)
    students: Student[];

    @ManyToOne(() => Teacher, (teacher) => teacher.courses)
    teacher: Teacher | null;
}