/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LiveCourse } from '../types';

export const LiveCourseCard: React.FC<{ course: LiveCourse; onClick: () => void; }> = ({ course, onClick }) => (
    <div className="course-card live-course-card" onClick={onClick}>
        <div className="course-thumbnail">
            <img src={course.thumbnail} alt={`Thumbnail for ${course.title}`} />
            <div className="thumbnail-overlay-live">
                <div className="rec-icon">
                    <div className="rec-dot"></div>
                    REC
                </div>
                <div className="play-icon-live">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653Z" />
                    </svg>
                </div>
                 <span className="thumbnail-title-live">{course.title}</span>
            </div>
        </div>
        <div className="course-info">
            <h4 className="course-title-main">{course.title}</h4>
        </div>
    </div>
);
