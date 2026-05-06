import { IsObject, IsString } from 'class-validator';
import { Course } from '../../courses/entities/course.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStudentDto {
    @ApiProperty({ description: 'The name of the student' })
    @IsString()
    readonly name: string | undefined;
    @ApiProperty({ description: 'The promotion of the student' })
    @IsString()
    readonly promotion: string | undefined;

    @ApiProperty({ description: 'The courses of the student', type: [Course] })
    @IsObject({ each: true })
    readonly courses: Course[] | undefined;
}
