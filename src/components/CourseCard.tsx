/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RecordedCourse } from '../types';

export const CourseCard: React.FC<{ course: RecordedCourse; onClick: () => void; }> = ({ course, onClick }) => (
    <div className="course-card" onClick={onClick}>
        <div className="course-thumbnail">
            <img src={course.thumbnail} alt={`Thumbnail for ${course.title}`} />
            <div className="thumbnail-overlay">
                <div className="status-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                       <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                </div>
                 <span className="thumbnail-title">{course.shortTitle}</span>
            </div>
        </div>
        <div className="course-info">
            <h4 className="course-title-main">{course.title}</h4>
        </div>
    </div>
);
