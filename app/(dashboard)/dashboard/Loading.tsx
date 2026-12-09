import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

export default function Loading() {
  return (
    <Box sx={{ width: "100%" }}>
      <div className="grid grid-rows-36 lg:grid-rows-22  h-screen gap-2 lg:grid-cols-10 col-span-4 ">
        <div className="row-span-4 col-span-4 lg:row-span-4 lg:col-span-2  rounded-xl">
          <Skeleton animation="wave" height={200} />
        </div>
        
        <div className="row-span-4  col-span-4 lg:col-span-2">
          <Skeleton animation="wave" height={200} />
        </div>
        <div className="row-span-4  col-span-4 lg:col-span-2">
          <Skeleton animation="wave" height={200} />
        </div>
        <div className="row-span-4  col-span-4 lg:col-span-4">
          <Skeleton animation="wave" height={200} />
        </div>
        <div className="lg:row-span-6 row-span-3 col-span-4 lg:col-span-4 ">
          <Skeleton animation="wave" height={200} />
         
           <Skeleton animation="wave" />
           <Skeleton animation="wave" />
        </div>
        <div className="lg:row-span-6 row-span-3 col-span-4 lg:col-span-6 ">
          <Skeleton animation="wave" height={200} />
         
           <Skeleton animation="wave" />
           <Skeleton animation="wave" />
        </div>
        
      </div>
    </Box>
  );
}
