import { IsObject, IsString } from 'class-validator';
import { Course } from '../../courses/entities/course.entity';

export class CreateStudentDto {
    @IsString()
    readonly name: string | undefined;
    @IsString()
    readonly promotion: string | undefined;

    @IsObject({ each: true })
    readonly courses: Course[] | undefined;
}
