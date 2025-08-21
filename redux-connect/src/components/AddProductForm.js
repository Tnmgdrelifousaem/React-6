import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from '../store/productsSlice';
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  FormControlLabel,
  Checkbox,
  Grid
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

function AddProductForm() {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    available: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.description && formData.price) {
      dispatch(addProduct({
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        available: formData.available
      }));
      setFormData({
        name: '',
        description: '',
        price: '',
        available: true
      });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        Добавить новый продукт
      </Typography>
      
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Название продукта"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              variant="outlined"
            />
          </Grid>
          
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Описание"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              multiline
              rows={3}
              variant="outlined"
            />
          </Grid>
          
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Цена"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              required
              variant="outlined"
              InputProps={{ inputProps: { min: 0 } }}
            />
          </Grid>
          
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  name="available"
                  checked={formData.available}
                  onChange={handleChange}
                  color="primary"
                />
              }
              label="Доступен для продажи"
            />
          </Grid>
          
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<AddIcon />}
              size="large"
              fullWidth
            >
              Добавить продукт
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}

export default AddProductForm;