import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DataSource, Repository } from "typeorm";
import { Teacher } from "./entities/teacher.entity";
import { Course } from "../courses/entities/course.entity";
import { CreateTeacherDto } from "./dto/create-teacher.dto";
import { PaginationQueryDto } from "../common/dto/pagination-query.dto";
import { UpdateTeacherDto } from "./dto/update-teacher.dto";


@Injectable()
export class TeacherService {
    constructor(
        @InjectRepository(Teacher) private readonly teacherRepository: Repository<Teacher>,
        @InjectRepository(Course) private readonly courseRepository: Repository<Course>,
        private dataSource: DataSource,
    ) {}
    findAll(paginationQuery: PaginationQueryDto) {
        return this.teacherRepository.find({ relations: { courses: true }, skip: paginationQuery.offset, take: paginationQuery.limit });
    }

    async findOne(id: number) {
        const teacher = await this.teacherRepository.findOne({ where: { id }, relations: { courses: true } });
        if (!teacher) {
            throw new Error(`Teacher with id ${id} not found`);
        }
        return teacher;
    }

    async findOneByName(name: string) {
        const teacher = await this.teacherRepository.findOne({ where: { name }, relations: { courses: true } });
        if (!teacher) {
            throw new Error(`Teacher with name ${name} not found`);
        }
        return teacher;
    }

    async create(createTeacherDto: CreateTeacherDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const courses = await Promise.all(
                createTeacherDto.courses?.map(({ name }) => this.preloadCoursesByName(name)) || []
            );
            const teacher = this.teacherRepository.create({ ...createTeacherDto, courses });
            const savedTeacher = await queryRunner.manager.save(teacher);
            await queryRunner.commitTransaction();
            return savedTeacher;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async update(id: number, updateTeacherDto: UpdateTeacherDto) {
        const teacherIndex = await this.teacherRepository.findOne({ where: { id } });
        if (!teacherIndex) {
            return `Teacher with id ${id} not found`;
        }
        if (teacherIndex) {
            return this.teacherRepository.update(id, updateTeacherDto);
        }
    }

async remove(id: number) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
        const teacher = await queryRunner.manager.findOne(Teacher, { where: { id }, relations: { courses: true } });
        if (!teacher) throw new Error(`Teacher with id ${id} not found`);

        // Set teacherId to null for all related courses
        if (teacher.courses && teacher.courses.length > 0) {
            for (const course of teacher.courses) {
                course.teacher = null;
                await queryRunner.manager.save(course);
            }
        }

        await queryRunner.manager.remove(teacher);
        await queryRunner.commitTransaction();
        return { message: `Teacher with id ${id} deleted` };
    } catch (error) {
        await queryRunner.rollbackTransaction();
        throw error;
    } finally {
        await queryRunner.release();
    }
}
    private async preloadCoursesByName(name: string): Promise<Course> {
        const existingCourse = await this.courseRepository.findOne({ where: { name } });
        if (existingCourse) {
            return existingCourse;
        }
        return this.courseRepository.create({ name });
    }
}    