import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { CourseService } from "./course.service";
import { UpdateCourseDto } from "./dto/update-course.dto";
import { CreateCourseDto } from "./dto/create-course.dto";
import { PaginationQueryDto } from "../common/dto/pagination-query.dto";

@Controller('course')
export class CourseController {
    constructor(private readonly courseService: CourseService) {}

    @Post()
    create(@Body() createCourseDto: CreateCourseDto) {
        const course = this.courseService.create(createCourseDto);
        return course;
    }

    @Get()
    findAll(@Query() paginationQuery: PaginationQueryDto) {
        return this.courseService.findAll(paginationQuery);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.courseService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateCourseDto: UpdateCourseDto) {
        return this.courseService.update(+id, updateCourseDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.courseService.remove(+id);
    }
}   