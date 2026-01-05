import { Controller, Get, Param, Query, Res, HttpStatus } from '@nestjs/common';
import { CoursesService} from './courses.service';
import type { Response } from 'express';

@Controller('courses')
export class CoursesController {
     constructor(private readonly coursesService: CoursesService) {} 

     @Get()
     getAllCourses(@Query('limit') limit: string) {
        const courses = this.coursesService.findAll();
        if (limit) {
            return courses.slice(0, Number(limit));
        }
        return courses
     }

     @Get(':id')
     getCourseById(@Param('id') id: string, @Res() res: Response) {
        const course = this.coursesService.findOne(Number(id));
        if (!course) {
            return res.status(HttpStatus.NOT_FOUND).json({ message: 'Course not found' });
        }
        return res.status(HttpStatus.OK).json(course);
     }
}
