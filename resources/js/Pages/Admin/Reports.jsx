import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PDFReport from './PDFReport';
import Chart from '@/Components/Chart';
import AdminLayout from '@/Layouts/AdminLayout';
import { 
  Table, 
  Card, 
  Typography, 
  Row, 
  Col, 
  Statistic, 
  Button, 
  Space, 
  Divider, 
  Tag,
  Tooltip
} from 'antd';
import { 
  DownloadOutlined, 
  DollarOutlined, 
  ShoppingOutlined, 
  FireOutlined, 
  CrownOutlined, 
  ShoppingCartOutlined 
} from '@ant-design/icons';

const { Title, Text } = Typography;

export default function Reports() {
  const {
    auth,
    totalSales,
    totalRevenue,
    monthlyRevenue,
    bestSellingProducts,
    topCustomers,
    recentOrders
  } = usePage().props;

  const reportData = {
    totalSales,
    totalRevenue,
    monthlyRevenue,
    bestSellingProducts,
    topCustomers,
    recentOrders,
  };

  // Prepare the data dynamically for Best-Selling Products (Doughnut chart)
  const bestProductLabels = bestSellingProducts.map(p => p.name);
  const bestProductData = bestSellingProducts.map(p => p.total_revenue);
  const productColors = ["#1890ff", "#f759ab", "#faad14", "#52c41a", "#2f54eb"];

  // Prepare the data dynamically for Top Customers (Table & Doughnut chart)
  const topCustomerNames = topCustomers.map(c => c.name);
  const topCustomerData = topCustomers.map(c => c.total_spent);

  // Prepare columns for antd Tables
  const topCustomersColumns = [
    {
      title: 'Customer',
      dataIndex: 'name',
      key: 'name',
      render: (text, record, index) => (
        <Space>
          <Tag color={productColors[index % productColors.length]}>#{index + 1}</Tag>
          {text}
        </Space>
      ),
    },
    {
      title: 'Total Spent',
      dataIndex: 'total_spent',
      key: 'total_spent',
      align: 'right',
      render: (value) => `${Number(value).toFixed(2)} DH`,
      sorter: (a, b) => a.total_spent - b.total_spent,
      defaultSortOrder: 'descend',
    }
  ];

  const recentOrdersColumns = [
    {
      title: 'Order ID',
      dataIndex: 'id',
      key: 'id',
      render: (id) => <Text strong>#{id}</Text>,
    },
    {
      title: 'Customer ID',
      dataIndex: 'user_id',
      key: 'user_id',
    },
    {
      title: 'Total',
      dataIndex: 'total_price',
      key: 'total_price',
      align: 'right',
      render: (value) => `${Number(value).toFixed(2)} DH`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        if (status === 'Completed') color = 'success';
        if (status === 'Processing') color = 'processing';
        if (status === 'Shipped') color = 'warning';
        if (status === 'Cancelled') color = 'error';
        return <Tag color={color}>{status}</Tag>;
      },
      filters: [
        { text: 'Completed', value: 'Completed' },
        { text: 'Processing', value: 'Processing' },
        { text: 'Shipped', value: 'Shipped' },
        { text: 'Cancelled', value: 'Cancelled' },
      ],
      onFilter: (value, record) => record.status === value,
    },
  ];

  return (
    <AdminLayout auth={auth}>
      <Head title="Reports" />
      <div className="p-6">
        {/* Page Header */}
        <Row justify="space-between" align="middle" className="mb-6">
          <Title level={2}>
            <Space>
              Reports & Analytics
            </Space>
          </Title>
          <PDFDownloadLink
            document={<PDFReport reportData={reportData} />}
            fileName="reports-dashboard.pdf"
          >
            {({ loading }) => (
              <Button 
                // type="primary" 
                icon={<DownloadOutlined />} 
                size="large"
                loading={loading}
              >
                {loading ? 'Generating PDF' : 'Download PDF'}
              </Button>
            )}
          </PDFDownloadLink>
        </Row>

        {/* Sales Overview */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false} className="h-full">
              <Statistic
                title="Total Sales"
                value={totalSales}
                prefix={<ShoppingOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false} className="h-full">
              <Statistic
                title="Total Revenue"
                value={totalRevenue}
                precision={2}
                prefix={<DollarOutlined />}
                suffix="DH"
                valueStyle={{ color: '#3f8600' }}
              />
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card bordered={false} title="Monthly Revenue" className="h-full">
              <div className="max-h-48 overflow-auto">
                <Table
                  dataSource={monthlyRevenue.map((data, index) => ({
                    key: index,
                    month: `Month ${data.month}`,
                    total: data.total
                  }))}
                  columns={[
                    { title: 'Month', dataIndex: 'month', key: 'month' },
                    { 
                      title: 'Revenue', 
                      dataIndex: 'total', 
                      key: 'total',
                      align: 'right',
                      render: (value) => `${Number(value).toFixed(2)} DH`
                    }
                  ]}
                  pagination={false}
                  size="small"
                />
              </div>
            </Card>
          </Col>
        </Row>

        {/* Charts & Tables */}
        <Row gutter={[16, 16]}>
          {/* Best-Selling Products Chart */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <FireOutlined style={{ color: '#ff4d4f' }} />
                  Best-Selling Products
                </Space>
              } 
              bordered={false}
              className="h-full"
            >
              <div className="w-full max-w-md mx-auto">
                <Chart
                  type="doughnut"
                  data={{
                    labels: bestProductLabels,
                    datasets: [{
                      data: bestProductData,
                      backgroundColor: productColors.slice(0, bestProductLabels.length),
                    }]
                  }}
                />
              </div>
            </Card>
          </Col>

          {/* Top Customers Chart */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <CrownOutlined style={{ color: '#faad14' }} />
                  Top Customers Spending
                </Space>
              } 
              bordered={false}
              className="h-full"
            >
              <div className="w-full max-w-md mx-auto">
                <Chart
                  type="pie"
                  data={{
                    labels: topCustomerNames,
                    datasets: [{
                      data: topCustomerData,
                      backgroundColor: productColors.slice(0, topCustomerNames.length),
                    }]
                  }}
                />
              </div>
            </Card>
          </Col>

          {/* Top Customers Table */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <CrownOutlined style={{ color: '#faad14' }} />
                  Top Customers
                </Space>
              } 
              bordered={false}
              className="h-full"
            >
              <Table 
                dataSource={topCustomers.map((customer, index) => ({
                  key: index,
                  ...customer
                }))}
                columns={topCustomersColumns}
                pagination={false}
              />
            </Card>
          </Col>

          {/* Recent Orders Table */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <ShoppingCartOutlined style={{ color: '#1890ff' }} />
                  Recent Orders
                </Space>
              } 
              bordered={false}
            >
              <Table
                dataSource={recentOrders.map((order, index) => ({
                  key: index,
                  ...order
                }))}
                columns={recentOrdersColumns}
                pagination={{ pageSize: 5 }}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </AdminLayout>
  );
}