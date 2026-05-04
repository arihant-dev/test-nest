import { IsObject, IsString } from "class-validator";
import { Course } from "../../courses/entities/course.entity";


export class CreateTeacherDto {
    @IsString()
    readonly name: string | undefined;
    

    @IsObject({ each: true })
    readonly courses: Course[] | undefined;
}