import {
  createSlice,
  createAsyncThunk,
  isRejectedWithValue,
  Tuple,
} from "@reduxjs/toolkit";

const API_URL = "http://localhost:8000/api/product";

export const AddProduct = createAsyncThunk(
  "product/get",
  async (
    {
      brand,
      model,
      title,
      description,
      price,
      quantity,
      storage,
      color,
      screen,
      camera,
      battery,
      os,
      cpu,
      ram,
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`${API_URL}/addproduct`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand,
          model,
          title,
          description,
          price,
          quantity,
          storage,
          color,
          screen,
          camera,
          battery,
          os,
          cpu,
          ram,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Ошибка при добавлении продукта");
      }

      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(AddProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(AddProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(AddProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice;
