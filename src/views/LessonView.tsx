/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CourseItem, Showcase, RecordedCourse, LiveCourse } from '../types';

export const LessonView = ({ courseInfo, onClose, onNavigate }: { courseInfo: { course: CourseItem; showcase: Showcase; index: number; }, onClose: () => void, onNavigate: (direction: 'next' | 'prev') => void; }) => {
    if (courseInfo.course.type === 'material') return null; // Should not happen

    const { course, showcase, index } = courseInfo;
    const [comment, setComment] = useState('');
    const [activeTab, setActiveTab] = useState<'sobre' | 'comentarios'>('sobre');

    const videoLessons = showcase.courses.filter(c => c.type !== 'material');
    const currentIndexInVideoLessons = videoLessons.findIndex(c => c.id === course.id);

    const hasPrev = currentIndexInVideoLessons > 0;
    const hasNext = currentIndexInVideoLessons < videoLessons.length - 1;
    
    const currentCourse = course as RecordedCourse | LiveCourse;

    return (
        <div className="lesson-view">
            <div className="lesson-content">
                <div className="lesson-breadcrumbs">
                    <span onClick={onClose}>Início</span> &gt; <span>{showcase.title.toUpperCase()}</span>
                </div>
                <h1 className="lesson-title-main">{currentCourse.title}</h1>
                <div className="video-player-container">
                     <img src={currentCourse.thumbnail} alt="Video placeholder" />
                     <div className="play-button-overlay">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653Z" /></svg>
                     </div>
                     <div className="video-bottom-bar">
                        <a href="#" className="youtube-link">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12.04 4.82c-2.32 0-4.38.62-6.02 1.86-.06.05-.12.1-.17.16L5.82 5.03c-.11-.12-.23-.24-.36-.35C7.42 3.1 9.58 2 12.04 2c4.94 0 8.96 4.02 8.96 8.96s-4.02 8.96-8.96 8.96-8.96-4.02-8.96-8.96c0-1.83.55-3.53 1.48-4.94.12-.18.25-.35.39-.51.06-.07.12-.13.19-.2.03-.03.06-.06.09-.09.05-.05.1-.1.15-.15.11-.09.22-.18.33-.27.05-.04.1-.08.15-.12.1-.08.2-.16.31-.23.06-.04.12-.08.18-.12.11-.07.22-.14.33-.2.06-.03.12-.07.18-.1.12-.06.24-.12.36-.18.06-.03.12-.06.18-.08.12-.06.24-.11.37-.16.06-.02.12-.05.18-.07.13-.05.26-.1.39-.14.06-.02.12-.04.18-.06.13-.04.26-.08.39-.12.06-.02.12-.03.18-.05.13-.04.26-.07.4-.1.06-.01.12-.03.18-.04.13-.03.27-.06.4-.08l.19-.04c.13-.02.26-.04.4-.06l.19-.03c.13-.02.26-.03.4-.04l.19-.02c.13-.01.26-.02.4-.03l.19-.01h.4c.13 0 .26-.01.4-.01M9.52 8.52v7.04l6.02-3.52-6.02-3.52Z" />
                            </svg>
                            Assistir no YouTube
                        </a>
                     </div>
                </div>
                <div className="lesson-actions-bar">
                    <div className="actions-left">
                         <button className="action-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V3a.75.75 0 0 1 .75-.75A2.25 2.25 0 0 1 16.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.25a2.25 2.25 0 0 1-2.25-2.25v-6.75a2.25 2.25 0 0 1 2.25-2.25H6.633Z" />
                            </svg>
                         </button>
                         <button className="action-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.867 15.5c.806 0 1.533.446 2.031 1.08a9.041 9.041 0 0 1 2.861 2.4c.723.384 1.35.956 1.653 1.715a4.498 4.498 0 0 0 .322 1.672V21a.75.75 0 0 1-.75.75A2.25 2.25 0 0 1 12.75 19.5c0-1.152-.26-2.243-.723-3.218-.266-.558.107-1.282.725-1.282h3.126c1.026 0 1.945-.694 2.054-1.715.045-.422.068-.85.068-1.285a11.95 11.95 0 0 1-2.649-7.521c-.388-.482-.987-.729-1.605-.729H8.23c-.483 0-.964.078-1.423.23l-3.114 1.04a4.501 4.501 0 0 0-1.423.23H1.5a2.25 2.25 0 0 1-2.25 2.25v6.75a2.25 2.25 0 0 1 2.25 2.25h1.233Z" />
                            </svg>
                         </button>
                         <button className="action-btn mark-seen">Marcar como visto <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.052-.143Z" clipRule="evenodd" /></svg></button>
                    </div>
                    <div className="actions-right">
                         <button className="action-btn nav-btn" onClick={() => onNavigate('prev')} disabled={!hasPrev}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg> Anterior</button>
                         <button className="action-btn nav-btn" onClick={() => onNavigate('next')} disabled={!hasNext}>Próximo <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg></button>
                    </div>
                </div>
                <div className="lesson-details-section">
                    <div className="comment-tabs">
                         <button
                            className={`comment-tab ${activeTab === 'sobre' ? 'active' : ''}`}
                            onClick={() => setActiveTab('sobre')}
                        >
                            Sobre
                        </button>
                        <button
                            className={`comment-tab ${activeTab === 'comentarios' ? 'active' : ''}`}
                            onClick={() => setActiveTab('comentarios')}
                        >
                            Comentários
                        </button>
                    </div>
                    <div className="lesson-details-content">
                        {activeTab === 'sobre' && (
                            <div>
                                <p className="lesson-description">
                                    {currentCourse.description || 'Nenhuma descrição para esta aula.'}
                                </p>
                                {currentCourse.attachments && currentCourse.attachments.length > 0 && (
                                    <div className="lesson-materials">
                                        <h4>Materiais Complementares</h4>
                                        <ul className="materials-list">
                                            {currentCourse.attachments.map(file => (
                                                <li key={file.name}>
                                                    <a href={file.url} download>
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.122 2.122l7.81-7.81" />
                                                        </svg>
                                                        <span>{file.name}</span>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                        {activeTab === 'comentarios' && (
                            <form className="comment-form" onSubmit={(e) => { e.preventDefault(); alert('Comentário enviado!'); setComment(''); }}>
                                <input type="text" value={comment} onChange={e => setComment(e.target.value)} placeholder="Deixe seu comentário" />
                                <button type="submit">Enviar <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M3.105 2.289a.75.75 0 0 0-.826.95l1.414 4.925A1.5 1.5 0 0 0 5.135 9.25h6.115a.75.75 0 0 1 0 1.5H5.135a1.5 1.5 0 0 0-1.442 1.086L2.279 16.76a.75.75 0 0 0 .95.826l16-5.333a.75.75 0 0 0 0-1.418l-16-5.333Z" /></svg></button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
            <aside className="lesson-sidebar">
                <ul className="lesson-playlist">
                    {showcase.courses.filter(c => c.type !== 'material').map((c, i) => (
                        <li key={c.id} className={`playlist-item ${c.id === course.id ? 'active' : ''} ${i < currentIndexInVideoLessons ? 'completed' : ''}`}>
                             <div className="playlist-status-icon">
                                {i < currentIndexInVideoLessons && (
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" /></svg>
                                )}
                             </div>
                             <span>{(c as RecordedCourse | LiveCourse).title}</span>
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    );
};
