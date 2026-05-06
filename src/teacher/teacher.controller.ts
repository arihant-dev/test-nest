import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { TeacherService } from "./teacher.service";
import { CreateTeacherDto } from "./dto/create-teacher.dto";
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';

@Controller('teachers')
export class TeacherController {
    constructor(private readonly teacherService: TeacherService) {}

    @Post()
    create(@Body() createTeacherDto: CreateTeacherDto) {
        const teacher = this.teacherService.create(createTeacherDto);

        return teacher;
    }

    @Get()
    findAll(@Query() paginationQuery: PaginationQueryDto) {
        // const [limit, offset] = paginationQuery;
        return this.teacherService.findAll(paginationQuery
        );
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.teacherService.findOne(+id);
    }

    @Get(':name')
    findOneByName(@Param('name') name: string) {
        return this.teacherService.findOneByName(name);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateTeacherDto: UpdateTeacherDto) {
        return this.teacherService.update(+id, updateTeacherDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.teacherService.remove(+id);
    }
}