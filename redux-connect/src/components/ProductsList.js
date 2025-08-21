import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct, toggleAvailability } from '../store/productsSlice';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Grid
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import InventoryIcon from '@mui/icons-material/Inventory';

function ProductsList({ onEdit }) {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот продукт?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleToggleAvailability = (id) => {
    dispatch(toggleAvailability(id));
  };

  if (products.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <InventoryIcon sx={{ fontSize: 60, color: 'text.secondary' }} />
        <Typography variant="h6" color="text.secondary" mt={2}>
          Продуктов пока нет
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} key={product.id}>
          <Card 
            sx={{ 
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              opacity: product.available ? 1 : 0.7
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                <Typography variant="h6" component="h3">
                  {product.name}
                </Typography>
                <Chip
                  label={product.available ? 'В наличии' : 'Нет в наличии'}
                  color={product.available ? 'success' : 'default'}
                  size="small"
                />
              </Box>
              
              <Typography variant="body2" color="text.secondary" paragraph>
                {product.description}
              </Typography>
              
              <Typography variant="h6" color="primary" gutterBottom>
                {product.price.toLocaleString('ru-RU')} ₽
              </Typography>
            </CardContent>
            
            <Box p={2} display="flex" gap={1}>
              <Button
                size="small"
                color="primary"
                startIcon={<EditIcon />}
                onClick={() => onEdit(product)}
                variant="outlined"
              >
                Редактировать
              </Button>
              
              <Button
                size="small"
                color={product.available ? 'warning' : 'success'}
                onClick={() => handleToggleAvailability(product.id)}
                variant="outlined"
              >
                {product.available ? 'Снять с продажи' : 'Вернуть в продажу'}
              </Button>
              
              <IconButton
                size="small"
                color="error"
                onClick={() => handleDelete(product.id)}
                sx={{ ml: 'auto' }}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default ProductsList;