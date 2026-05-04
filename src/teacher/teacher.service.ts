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

    findOne(id: number) {
        return this.teacherRepository.findOne({ where: { id }, relations: { courses: true } });
    }

    async create(createTeacherDto: CreateTeacherDto) {
        const courses = await Promise.all(createTeacherDto.courses?.map(({name}) => this.preloadCoursesByName(name)) || []);
        const teacher = this.teacherRepository.create({ ...createTeacherDto, courses });
        return this.teacherRepository.save(teacher);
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
        const teacherIndex = await this.teacherRepository.findOne({ where: { id } });
        if (!teacherIndex) {
            return `Teacher with id ${id} not found`;
        }
        if (teacherIndex) {
            return this.teacherRepository.delete(id);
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