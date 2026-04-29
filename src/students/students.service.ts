import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from '../courses/entities/course.entity';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';

@Injectable()
export class StudentsService {
  constructor(@InjectRepository(Student) private readonly studentRepository: Repository<Student>,@InjectRepository(Course) private readonly courseRepository: Repository<Course>) {}
  async create(createStudentDto: CreateStudentDto) {
    const courses = await  Promise.all(createStudentDto.courses?.map(({name}) => this.preloadCoursesByName(name)) || []);
    const student = this.studentRepository.create({ ...createStudentDto, courses });
    return this.studentRepository.save(student);
  }

  findAll(paginationQuery: PaginationQueryDto) {
    return this.studentRepository.find(
      {
        relations: {
          courses: true,
        },
        skip: paginationQuery.offset,
        take: paginationQuery.limit,
      }
    );
  }

  findOne(id: number) {
    return this.studentRepository.findOne(
      {
        where: { id },
        relations: {
          courses: true,
        },
      }
    );
  }

  async update(id: number, updateStudentDto: UpdateStudentDto) {
    const student = await this.studentRepository.findOne({ where: { id } });
    if (!student) {
      return `Student with id ${id} not found`;
    }
    if (student){
      return this.studentRepository.update(id, updateStudentDto)
    }
  }

  async remove(id: number) {
    const studentIndex = await this.studentRepository.findOne({ where: { id } });
    if (!studentIndex) {
      return `Student with id ${id} not found`;
    }
    if (studentIndex) {
      return this.studentRepository.delete(id);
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
