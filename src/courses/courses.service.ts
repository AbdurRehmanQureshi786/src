import { Injectable } from '@nestjs/common';
import { LoggerService } from '../common/logger/logger.service';

export interface Course {
id: number;
title: string;
description: string;
}


@Injectable()
export class CoursesService {
    private courses: Course[]= [
        { id: 1, title: 'NestJS Fundamentals', description: 'Intro to NestJS.'},
        { id: 2, title: 'Advanced NestJS', description: 'Deep dive into NestJS.'},
    ];

    constructor(private readonly logger: LoggerService) {}

    findAll (): Course[] {
        this.logger.log('Fetching all courses');
        return this.courses;
    }

    findOne (id: number): Course | undefined {
        this.logger.log(`Fetching course with id: ${id}`);
        const course = this.courses.find((c) => c.id === id);
        if (!course) {
            this.logger.log(`Course with id: ${id} not found`);
        }
        return course;
    }

}
