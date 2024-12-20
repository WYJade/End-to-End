import React from 'react';
import { Table } from 'antd';
import './isf.css';

const ISF = () => {
  const columns = [
    {
      title: 'ISF Number',
      dataIndex: 'isfNumber',
      key: 'isfNumber',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Filing Date',
      dataIndex: 'filingDate',
      key: 'filingDate',
    },
    {
      title: 'Bill of Lading',
      dataIndex: 'billOfLading',
      key: 'billOfLading',
    },
    {
      title: 'Vessel',
      dataIndex: 'vessel',
      key: 'vessel',
    },
    {
      title: 'ETD',
      dataIndex: 'etd',
      key: 'etd',
    },
    {
      title: 'ETA',
      dataIndex: 'eta',
      key: 'eta',
    }
  ];

  const data = [
    // Sample data
    {
      key: '1',
      isfNumber: 'ISF-2024-001',
      status: 'Filed',
      filingDate: '2024-01-15',
      billOfLading: 'BOL123456',
      vessel: 'VESSEL001',
      etd: '2024-01-20',
      eta: '2024-02-05'
    },
    // More data rows...
  ];

  return (
    <div className="isf-container">
      <h1>ISF Management</h1>
      <Table columns={columns} dataSource={data} />
    </div>
  );
};

export default ISF; 