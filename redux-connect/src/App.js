import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AddProductForm from './components/AddProductForm';
import ProductsList from './components/ProductsList';
import EditProductModal from './components/EditProductModal';

function App() {
  const [editingProduct, setEditingProduct] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setEditingProduct(null);
  };

  const theme = createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Каталог продуктов
        </Typography>
        
        <AddProductForm />
        
        <Box mt={4}>
          <Typography variant="h5" gutterBottom>
            Список продуктов
          </Typography>
          <ProductsList onEdit={handleEdit} />
        </Box>

        <EditProductModal
          open={isEditModalOpen}
          product={editingProduct}
          onClose={handleCloseEditModal}
        />
      </Container>
    </ThemeProvider>
  );
}

export default App;