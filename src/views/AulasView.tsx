/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Showcase, LiveCourse, CourseItem, MaterialItem } from '../types';
import { mockRecordedCourses, mockMaterials } from '../data';
import { LiveCourseCard } from '../components/LiveCourseCard';
import { CourseCard } from '../components/CourseCard';
import { MaterialCard } from '../components/MaterialCard';

export const AulasView = ({ onSelectMaterial, onSelectCourse }: { onSelectMaterial: (material: MaterialItem) => void; onSelectCourse: (course: CourseItem, showcase: Showcase, index: number) => void; }) => {
    const showcaseTitles = [
        'Primeiros Passos',
        'Revenda Pró',
        'Gerente Pró',
        'Frentista Pró',
        'Trilha da Revenda',
        'Meu Posto',
        'Materiais Complementares'
    ];
    
    const liveThumbnails = [
        "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
        "https://images.unsplash.com/photo-1575047248163-0387f54cbe45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60"
    ];

    const showcases: Showcase[] = showcaseTitles.map((title, index) => {
        if (title === 'Materiais Complementares') {
            return {
                title,
                courses: mockMaterials
            };
        }

        const liveSession: LiveCourse = {
            type: 'live',
            id: `l${index + 1}`,
            title: `${title} AO VIVO`,
            thumbnail: liveThumbnails[index % liveThumbnails.length]
        };
        const randomCourses = [...mockRecordedCourses].sort(() => 0.5 - Math.random()).slice(0, 5);
        return {
            title,
            courses: [liveSession, ...randomCourses]
        };
    });

    return (
        <div>
            {showcases.map(showcase => (
                <section key={showcase.title} className="course-showcase">
                    <h3 className="showcase-title">{showcase.title}</h3>
                    <div className="course-track">
                        {showcase.courses.map((item, index) => {
                            if (item.type === 'live') {
                                return <LiveCourseCard key={item.id} course={item} onClick={() => onSelectCourse(item, showcase, index)} />;
                            }
                            if (item.type === 'recorded') {
                                return <CourseCard key={item.id} course={item} onClick={() => onSelectCourse(item, showcase, index)} />;
                            }
                            if (item.type === 'material') {
                                return <MaterialCard key={item.id} material={item} onClick={() => onSelectMaterial(item)} />;
                            }
                            return null;
                        })}
                    </div>
                </section>
            ))}
        </div>
    );
};
