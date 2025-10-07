/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MaterialItem } from '../types';

export const MaterialDetailsModal = ({ material, onClose }: { material: MaterialItem; onClose: () => void }) => (
    <div className="modal-overlay" onClick={onClose}>
        <div className="modal-container material-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
                <h2>{material.title}</h2>
                <button className="modal-close-button" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-content">
                <p className="material-description">{material.description}</p>
                <div className="modal-footer">
                    <button className="button-primary" onClick={() => alert(`Downloading ${material.title}...`)}>
                        Download
                    </button>
                </div>
            </div>
        </div>
    </div>
);
