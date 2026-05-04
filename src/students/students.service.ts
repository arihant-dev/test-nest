import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Course } from '../courses/entities/course.entity';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { Event } from '../events/entities/events.entity';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class StudentsService {
  constructor(
  @InjectRepository(Student) private readonly studentRepository: Repository<Student>,
  @InjectRepository(Course) private readonly courseRepository: Repository<Course>,
  private dataSource: DataSource,
  private readonly configService: ConfigService,
) {
  const databaseHost = this.configService.get<string>('DATABASE_HOST');
  console.log(`Database Host: ${databaseHost}`);
}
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

  async recommendStudent(student: Student) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      student.recommendations++;

      const recommenedEvent = new Event()
      recommenedEvent.name = 'recommend_student';
      recommenedEvent.type = 'student';
      recommenedEvent.payload = { studentId: student.id };
      await queryRunner.manager.save(recommenedEvent);
      await queryRunner.commitTransaction();
    } catch (error) {
      console.log(error);
      await queryRunner.rollbackTransaction();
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
