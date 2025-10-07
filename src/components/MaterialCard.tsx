/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MaterialItem } from '../types';

export const MaterialCard: React.FC<{ material: MaterialItem; onClick: () => void }> = ({ material, onClick }) => (
    <div className="course-card material-card" onClick={onClick}>
        <div className="course-thumbnail">
            <img src={material.thumbnail} alt={`Thumbnail for ${material.title}`} />
            <div className="thumbnail-overlay-material">
                <div className="download-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                </div>
            </div>
        </div>
        <div className="course-info">
            <h4 className="course-title-main">{material.title}</h4>
        </div>
    </div>
);
