import React from 'react';
import { PROJECTS } from '../constants';

const ProjectTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden border border-gray-100">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-8 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Client / Partner
              </th>
              <th scope="col" className="px-8 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Project Scope
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {PROJECTS.map((project, idx) => (
              <tr key={idx} className="hover:bg-primary/5 transition-colors duration-200 group">
                <td className="px-8 py-6 whitespace-nowrap">
                  <div className="text-sm font-bold text-secondary group-hover:text-primary transition-colors">
                    {project.client}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-sm text-gray-600 leading-relaxed">
                    {project.project}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectTable;