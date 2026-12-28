import {
  createAsyncThunk,
  createSlice
} from "@reduxjs/toolkit";


import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  type Product,
  type ProductFilter,
  type CreateProductRequest,
  type UpdateProductRequest,
} from "./productApi";



interface ProductState {

  products: Product[];

  selectedProduct: Product | null;

  loading: boolean;

  error: string | null;

}



const initialState: ProductState = {

  products: [],

  selectedProduct: null,

  loading: false,

  error: null,

};



// GET PRODUCTS

export const fetchProducts =
createAsyncThunk<

  Product[],
  ProductFilter | undefined

>(

  "products/fetch",

  async(filters)=>{

    return await getProducts(filters);

  }

);



// GET PRODUCT BY ID

export const fetchProductById =
createAsyncThunk(

  "products/getById",

  async(

    id:number,

    {rejectWithValue}

  )=>{


    try {


      return await getProductById(id);


    }catch(error:any){


      return rejectWithValue(
        error.message ??
        "Error loading product"
      );


    }


  }

);



// CREATE PRODUCT

export const createProductAction =
createAsyncThunk(

  "products/create",

  async(

    request:CreateProductRequest,

    {rejectWithValue}

  )=>{


    try {


      return await createProduct(request);


    }catch(error:any){


      return rejectWithValue(
        error.message ??
        "Error creating product"
      );


    }


  }

);



// UPDATE PRODUCT

export const updateProductAction =
createAsyncThunk(

  "products/update",

  async(

    data:{
      id:number;
      request:UpdateProductRequest;
    },

    {rejectWithValue}

  )=>{


    try {


      return await updateProduct(

        data.id,

        data.request

      );


    }catch(error:any){


      return rejectWithValue(
        error.message ??
        "Error updating product"
      );


    }


  }

);



// DELETE PRODUCT

export const deleteProductAction =
createAsyncThunk(

  "products/delete",

  async(

    id:number,

    {rejectWithValue}

  )=>{


    try {


      await deleteProduct(id);


      return id;


    }catch(error:any){


      return rejectWithValue(
        error.message ??
        "Error deleting product"
      );


    }


  }

);





const productSlice =
createSlice({

  name:"products",

  initialState,


  reducers:{},


  extraReducers:(builder)=>{


    builder


    // GET PRODUCTS

    .addCase(

      fetchProducts.pending,

      (state)=>{

        state.loading=true;

        state.error=null;

      }

    )


    .addCase(

      fetchProducts.fulfilled,

      (

        state,

        action

      )=>{

        state.loading=false;

        state.products =
          action.payload;

      }

    )


    .addCase(

      fetchProducts.rejected,

      (

        state,

        action

      )=>{

        state.loading=false;

        state.products=[];

        state.error =
          action.error.message ??
          "Error loading products";

      }

    )



    // GET PRODUCT BY ID

    .addCase(

      fetchProductById.pending,

      (state)=>{

        state.loading=true;

        state.error=null;

      }

    )


    .addCase(

      fetchProductById.fulfilled,

      (

        state,

        action

      )=>{

        state.loading=false;

        state.selectedProduct =
          action.payload;

      }

    )


    .addCase(

      fetchProductById.rejected,

      (

        state,

        action

      )=>{

        state.loading=false;

        state.error =
          action.payload as string ??
          "Error loading product";

      }

    )



    // CREATE

    .addCase(

      createProductAction.fulfilled,

      (

        state,

        action

      )=>{


        state.products.push(
          action.payload
        );


        state.error=null;


      }

    )



    // UPDATE

    .addCase(

      updateProductAction.fulfilled,

      (

        state,

        action

      )=>{


        const index =
          state.products.findIndex(

            product =>
              product.id === action.payload.id

          );


        if(index !== -1){

          state.products[index] =
            action.payload;

        }


        state.selectedProduct =
          action.payload;


        state.error=null;


      }

    )



    // DELETE

    .addCase(

      deleteProductAction.fulfilled,

      (

        state,

        action

      )=>{


        state.products =
          state.products.filter(

            product =>
              product.id !== action.payload

          );


        state.error=null;


      }

    )



    // DELETE ERROR

    .addCase(

      deleteProductAction.rejected,

      (

        state,

        action

      )=>{


        state.error =
          action.payload as string ??
          "Error deleting product";


      }

    );


  }


});


export default productSlice.reducer;