import React from 'react';
import { Inertia } from '@inertiajs/inertia';
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { toast,ToastContainer } from 'react-toastify';  // Assuming you're using react-toastify for notifications

const Orders = ({ orders, auth }) => {
    // Initialize useForm hook with initial values
    const { data, setData, post, errors } = useForm({
        status: '', // Track the selected status
    });

    // Function to handle order status update
    const updateOrderStatus = (orderId, status) => {
        post(route('admin.orders.updateStatus', orderId), {
            data: { status },
            onSuccess: () => {
                toast.success("Order status updated successfully!");
            },
            onError: () => {
                toast.error("An error occurred. Please try again later.");
            },
        });
    };

    const onSubmit = (orderId, data) => {
        updateOrderStatus(orderId, data.status);
    };

    return (
        <AdminLayout auth={auth}>
             <Head title="Orders Management" />
            <div>
            <ToastContainer />
                <Typography variant="h4" gutterBottom className='text-center'>
                    Orders Management
                </Typography>

                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Order ID</TableCell>
                                <TableCell>User ID</TableCell>
                                <TableCell>Total Price</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell>{order.id}</TableCell>
                                    <TableCell>{order.user_id}</TableCell>
                                    <TableCell>${order.total_price}</TableCell>
                                    <TableCell>{order.status}</TableCell>
                                    <TableCell>
                                        {/* Form for updating order status */}
                                        <form onSubmit={(e) => {
                                            e.preventDefault();
                                            onSubmit(order.id, data);
                                        }}>
                                            <FormControl fullWidth variant="outlined">
                                                <InputLabel>Status</InputLabel>
                                                <Select
                                                    label="Status"
                                                    value={data.status || order.status}
                                                    onChange={(e) => setData('status', e.target.value)}
                                                >
                                                    <MenuItem value="pending">Pending</MenuItem>
                                                    <MenuItem value="shipped">Shipped</MenuItem>
                                                    <MenuItem value="delivered">Delivered</MenuItem>
                                                    <MenuItem value="cancelled">Cancelled</MenuItem>
                                                </Select>
                                            </FormControl>

                                            <Button
                                                type="submit"
                                                variant="contained"
                                                color="primary"
                                                sx={{ marginTop: '10px' }}
                                                disabled={order.status === 'cancelled'}
                                            >
                                                Update Status
                                            </Button>
                                        </form>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </AdminLayout>
    );
};

export default Orders;
