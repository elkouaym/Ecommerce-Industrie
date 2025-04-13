import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    padding: 30,
    backgroundColor: '#F5F5F5',
  },
  section: {
    marginBottom: 20,
    padding: 20,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    border: '1px solid #E5E5E5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  table: {
    display: 'table',
    width: '100%',
    border: '1px solid #E5E5E5',
    borderRadius: 8,
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: 'row',
    padding: 10,
    borderBottom: '1px solid #E5E5E5',
  },
  tableCell: {
    fontSize: 12,
    color: '#333333',
    padding: 5,
    width: '25%', // Ensuring each cell takes up equal space
  },
  tableHeader: {
    backgroundColor: '#4CAF50',
    color: '#ffffff',
    fontWeight: 'bold',
    padding: 10,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 15,
  },
});

const PDFReport = ({ reportData }) => {
  return (
    <Document>
      <Page style={styles.page}>
        {/* Title Section */}
        <View style={styles.section}>
          <Text style={styles.title}>Reports Dashboard</Text>
        </View>

        {/* Monthly Revenue Table */}
        <View style={styles.section}>
          <Text style={styles.subtitle}>Monthly Revenue</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={[styles.tableHeader, { width: '50%' }]}>Month</Text>
              <Text style={[styles.tableHeader, { width: '50%' }]}>Revenue</Text>
            </View>
            {reportData.monthlyRevenue.map((data, index) => (
              <View style={styles.tableRow} key={index}>
                <Text style={[styles.tableCell, { width: '50%' }]}>Month {data.month}</Text>
                <Text style={[styles.tableCell, { width: '50%' }]}>${Number(data.total).toFixed(2)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Best-Selling Products Table */}
        <View style={styles.section}>
          <Text style={styles.subtitle}>Best-Selling Products</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={[styles.tableHeader, { width: '60%' }]}>Product</Text>
              <Text style={[styles.tableHeader, { width: '40%' }]}>Total Revenue</Text>
            </View>
            {reportData.bestSellingProducts.map((product, index) => (
              <View style={styles.tableRow} key={index}>
                <Text style={[styles.tableCell, { width: '60%' }]}>{product.name}</Text>
                <Text style={[styles.tableCell, { width: '40%' }]}>${Number(product.total_revenue).toFixed(2)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Top Customers Table */}
        <View style={styles.section}>
          <Text style={styles.subtitle}>Top Customers</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={[styles.tableHeader, { width: '60%' }]}>Customer</Text>
              <Text style={[styles.tableHeader, { width: '40%' }]}>Total Spent</Text>
            </View>
            {reportData.topCustomers.map((customer, index) => (
              <View style={styles.tableRow} key={index}>
                <Text style={[styles.tableCell, { width: '60%' }]}>{customer.name}</Text>
                <Text style={[styles.tableCell, { width: '40%' }]}>${Number(customer.total_spent).toFixed(2)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Orders Table */}
        <View style={styles.section}>
          <Text style={styles.subtitle}>Recent Orders</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={[styles.tableHeader, { width: '25%' }]}>Order ID</Text>
              <Text style={[styles.tableHeader, { width: '25%' }]}>Customer ID</Text>
              <Text style={[styles.tableHeader, { width: '25%' }]}>Total</Text>
              <Text style={[styles.tableHeader, { width: '25%' }]}>Status</Text>
            </View>
            {reportData.recentOrders.map((order, index) => (
              <View style={styles.tableRow} key={index}>
                <Text style={[styles.tableCell, { width: '25%' }]}>{order.id}</Text>
                <Text style={[styles.tableCell, { width: '25%' }]}>{order.user_id}</Text>
                <Text style={[styles.tableCell, { width: '25%' }]}>${Number(order.total_price).toFixed(2)}</Text>
                <Text style={[styles.tableCell, { width: '25%' }]}>{order.status}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default PDFReport;
