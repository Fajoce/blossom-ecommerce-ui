import {
 Snackbar,
 Alert
} from "@mui/material";


import {
 useAppDispatch,
 useAppSelector
} from "../../app/hooks";


import {
 hideSnackbar
} from "../snackbar/snackbarSlice";



export default function AppSnackbar(){


const dispatch=useAppDispatch();


const {
 open,
 message,
 severity

}=useAppSelector(
 state=>state.snackbar
);



return (

<Snackbar

 open={open}

 autoHideDuration={3000}

 onClose={()=>
   dispatch(hideSnackbar())
 }

>

<Alert

 severity={severity}

 onClose={()=>
   dispatch(hideSnackbar())
 }

 sx={{
   width:"100%"
 }}

>

{message}

</Alert>


</Snackbar>

);


}