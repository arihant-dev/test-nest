import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Course } from "./entities/course.entity";
import { CreateCourseDto } from "./dto/create-course.dto";
import { Repository } from "typeorm";
import { PaginationQueryDto } from "../common/dto/pagination-query.dto";
import { UpdateCourseDto } from "./dto/update-course.dto";

@Injectable()
export class CourseService {
    constructor(
        @InjectRepository(Course) private readonly courseRepository: Repository<Course>
    ) {}
    async create(createCourseDto: CreateCourseDto) {
        const course = this.courseRepository.create(createCourseDto);
        return this.courseRepository.save(course);
    }

    findAll(paginationQuery: PaginationQueryDto) {
        return this.courseRepository.find({ skip: paginationQuery.offset, take: paginationQuery.limit });
    }

    findOne(id: number) {
        return this.courseRepository.findOne({ where: { id } });
    }

    async update(id: number, updateCourseDto: UpdateCourseDto) {
        const course = await this.courseRepository.findOne({ where: { id } });
        if (!course) {
            return `Course with id ${id} not found`;
        }
        if (course) {
            return this.courseRepository.update(id, updateCourseDto);
        }
    }

    async remove(id: number) {
        const courseIndex = await this.courseRepository.findOne({ where: { id } });
        if (!courseIndex) {
            return `Course with id ${id} not found`;
        }
        if (courseIndex) {
            return this.courseRepository.delete(id);
        }
    }
}