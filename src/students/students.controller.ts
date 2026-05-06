import { Controller, Get, Post, Body, Patch, Param, Delete, Query, SetMetadata, UseInterceptors } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { Public } from '../common/decorators/public.decorator';
import { ForbiddenExceptionFilter } from '../common/filters/forbidden-exception.filter';
import { ParseIntPipe } from '../common/pipes/parse-int.pipe';

@Public()
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @UseInterceptors(ForbiddenExceptionFilter)
  create(@Body() createStudentDto: CreateStudentDto) {
    const student = this.studentsService.create(createStudentDto);

    return student;
  }

  @Get()
  async findAll(@Query() paginationQuery: PaginationQueryDto) {
    // const [limit, offset] = paginationQuery;
    return this.studentsService.findAll(paginationQuery
    );
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStudentDto: UpdateStudentDto) {
    return this.studentsService.update(+id, updateStudentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentsService.remove(+id);
  }
}
