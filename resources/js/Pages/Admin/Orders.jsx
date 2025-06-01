import React, { useState } from 'react';
import { Table, Select, Button, Typography, message, Space, Tag, Card, Tooltip, Statistic, Row, Col, Dropdown } from 'antd';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { ShoppingCartOutlined, CheckCircleOutlined, ClockCircleOutlined, SendOutlined, CloseCircleOutlined, EditOutlined, MoreOutlined, DollarOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';

const { Option } = Select;
const { Title, Text } = Typography;

const Orders = ({ orders, auth }) => {
    const [expandedRowKeys, setExpandedRowKeys] = useState([]);
    const { data, setData, post, processing } = useForm({
        status: '',
    });

    const updateOrderStatus = (orderId, status) => {
        post(route('admin.orders.updateStatus', orderId), {
            data: { status },
            onSuccess: () => {
                message.success("Order status updated successfully!");
            },
            onError: () => {
                message.error("An error occurred. Please try again later.");
            },
        });
    };

    const getStatusColor = (status) => {
        const statusColors = {
            pending: 'gold',
            processing: 'blue',
            shipped: 'cyan',
            delivered: 'green',
            cancelled: 'red',
        };
        return statusColors[status] || 'default';
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending':
                return <ClockCircleOutlined />;
            case 'shipped':
                return <SendOutlined />;
            case 'delivered':
                return <CheckCircleOutlined />;
            case 'cancelled':
                return <CloseCircleOutlined />;
            default:
                return <ClockCircleOutlined />;
        }
    };

    // Order summary statistics
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(order => order.status === 'pending').length;
    const shippedOrders = orders.filter(order => order.status === 'shipped').length;
    const deliveredOrders = orders.filter(order => order.status === 'delivered').length;

    const columns = [
        {
            title: 'Order ID',
            dataIndex: 'id',
            key: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (id) => <Text strong>#{id}</Text>,
        },
        {
            title: 'Customer',
            dataIndex: 'user_id',
            key: 'user_id',
            render: (userId, record) => (
                <Space>
                    <UserOutlined />
                    <Tooltip title={`User ID: ${userId}`}>
                        <Text>{record.user?.name || `User #${userId}`}</Text>
                    </Tooltip>
                </Space>
            ),
        },
        {
            title: 'Date',
            dataIndex: 'created_at',
            key: 'created_at',
            render: (date) => (
                <Space>
                    <CalendarOutlined />
                    <Text>{new Date(date).toLocaleDateString()}</Text>
                </Space>
            ),
            sorter: (a, b) => new Date(a.created_at) - new Date(b.created_at),
        },
        {
            title: 'Total',
            dataIndex: 'total_price',
            key: 'total_price',
            sorter: (a, b) => a.total_price - b.total_price,
            render: (price) => (
                <Space>
                    <DollarOutlined />
                    <Text strong>{parseFloat(price).toFixed(2)} DH</Text>
                </Space>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            filters: [
                { text: 'Pending', value: 'pending' },
                { text: 'Shipped', value: 'shipped' },
                { text: 'Delivered', value: 'delivered' },
                { text: 'Cancelled', value: 'cancelled' },
            ],
            onFilter: (value, record) => record.status === value,
            render: (status) => (
                <Tag icon={getStatusIcon(status)} color={getStatusColor(status)}>
                    {status.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, order) => (
                <Space>
                    <Select
                        size="middle"
                        value={data.status || order.status}
                        onChange={(value) => setData('status', value)}
                        style={{ width: 120 }}
                        disabled={order.status === 'cancelled'}
                    >
                        <Option value="pending">Pending</Option>
                        <Option value="shipped">Shipped</Option>
                        <Option value="delivered">Delivered</Option>
                        <Option value="cancelled">Cancelled</Option>
                    </Select>
                    <Button
                        className='border-2 '
                        icon={<EditOutlined />}
                        onClick={() => updateOrderStatus(order.id, data.status || order.status)}
                        loading={processing}
                        disabled={order.status === 'cancelled' || (!data.status || data.status === order.status)}
                        size="middle"
                    >
                        Update
                    </Button>
                </Space>
            ),
        },
    ];

    // Expandable row render for order items
    const expandedRowRender = (record) => {
        const itemColumns = [
            { 
                title: 'Product', 
                dataIndex: 'product', 
                key: 'product',
                render: (product) => product?.name || 'Unknown Product'
            },
            { 
                title: 'Price', 
                dataIndex: 'price', 
                key: 'price',
                render: (price) => `${parseFloat(price).toFixed(2)} DH`
            },
            { 
                title: 'Quantity', 
                dataIndex: 'quantity', 
                key: 'quantity' 
            },
            { 
                title: 'Subtotal', 
                key: 'subtotal',
                render: (_, record) => `${(parseFloat(record.price) * record.quantity).toFixed(2)} DH`
            },
        ];

        return (
            <Table
                columns={itemColumns}
                dataSource={record.order_items || []}
                pagination={false}
                rowKey="id"
            />
        );
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Orders Management" />
            <div className="p-6">
                <Title level={2} className="mb-8 text-center">
                    Orders Management
                </Title>

                {/* Dashboard cards */}
                <Row gutter={16} className="mb-6">
                    <Col xs={24} sm={12} md={6}>
                        <Card>
                            <Statistic 
                                title="Total Orders" 
                                value={totalOrders} 
                                prefix={<ShoppingCartOutlined />} 
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Card>
                            <Statistic 
                                title="Pending" 
                                value={pendingOrders} 
                                valueStyle={{ color: '#faad14' }}
                                prefix={<ClockCircleOutlined />} 
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Card>
                            <Statistic 
                                title="Shipped" 
                                value={shippedOrders} 
                                valueStyle={{ color: '#1890ff' }}
                                prefix={<SendOutlined />} 
                            />
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Card>
                            <Statistic 
                                title="Deilivered"
                                prefix={<CheckCircleOutlined />} 
                                value={deliveredOrders} 
                                
                                valueStyle={{ color: '#3f8600' }}
                            />
                        </Card>
                    </Col>
                </Row>

                <Card>
                    <Table
                        dataSource={orders}
                        columns={columns}
                        rowKey="id"
                        pagination={{ 
                            pageSize: 10,
                            showSizeChanger: true,
                            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} orders`
                        }}
                        expandable={{
                            expandedRowRender,
                            expandedRowKeys,
                            onExpand: (expanded, record) => {
                                const keys = [...expandedRowKeys];
                                if (expanded) {
                                    keys.push(record.id);
                                } else {
                                    const index = keys.indexOf(record.id);
                                    if (index !== -1) {
                                        keys.splice(index, 1);
                                    }
                                }
                                setExpandedRowKeys(keys);
                            }
                        }}
                    />
                </Card>
            </div>
        </AdminLayout>
    );
};

export default Orders;