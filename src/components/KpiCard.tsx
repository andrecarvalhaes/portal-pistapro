/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const KpiCard = ({ title, value }: { title: string; value: string | number; }) => (
  <div className="kpi-card">
    <h3 className="kpi-card-title">{title}</h3>
    <p className="kpi-card-value">{value}</p>
  </div>
);
