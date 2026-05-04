import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "../../courses/entities/course.entity";

@Entity()
export class Student {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    promotion: string;
    
    @Column({ default: 0 })
    recommendations: number;

    @ManyToMany(() => Course, (course) => course.students, { cascade: true, })
    @JoinTable()
    courses: Course[];

    
}