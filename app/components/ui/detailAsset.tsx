import { Divider } from "@mui/material";
import { formatRupiah } from "../utils/formatRupiah";
import { X } from "lucide-react";


interface detailAsset {
    PoNumber: string;
    datePo: string;
    BastNumber: string;
    dateBast: string;
    vendor: string;
    description: string;
    assetLocation: string;
    assetCode: string;
    assetName: string;
    assetCategory: string;
    assetType: string;
    brand: string;
    serialNumber: string;
    price: number;
}

interface Props {
    details: detailAsset;
    onClick: () => void;
}

const DetailForm = ({ details, onClick }: Props) => {


    return (
        <>
            <div className="w-2xl h-screen bg-white">
                <div className="flex items-center justify-between">


                    <div className="flex items-start  justify-center  gap-2">
                        <div>
                            <p className="text-slate-900 font-semibold">{details.assetName}</p>
                            <p className="text-slate-500 text-xs">{details.assetCode}</p>
                        </div>

                        <span className="   border border-emerald-500 text-emerald-600 px-2 py-1 rounded-full flex items-center font-semibold text-xs">
                            <p>{details.assetType}</p>
                        </span>
                    </div>
                    <span className=" ">
                        <button onClick={onClick} className="bg-slate-100 hover:bg-slate-200 cursor-pointer  flex items-center rounded-full p-1 "><X className="text-red-200 hover:text-red-300" /></button>
                    </span>
                </div>
                <Divider>
                    <p className="text-slate-700 font-semibold py-6">Asset Information</p>
                </Divider>

                <div className="grid grid-cols-2 items-start gap-x-6">

                    {/* 
                    <div className="grid grid-cols-[130px_auto_1fr] content-start  gap-x-2 gap-y-2 text-emerald-600">

                        <p>Brand / Merk</p>
                        <span>:</span>
                        <p>{details.brand}</p>
                        <p>Serial Number</p>
                        <span>:</span>
                        <p>{details.serialNumber}</p>

                        

                        
                    </div>
                    <div className="grid grid-cols-[130px_auto_1fr] content-start gap-x-2 gap-y-2  text-emerald-600 ">
                        <p>Asset Category</p>
                        <span>:</span>
                        <p>{details.assetCategory}</p>

                        <p>Asset Type</p>
                        <span>:</span>
                        <p>{details.assetType}</p>

                        <p>Price</p>
                        <span>:</span>
                        <p>{`${formatRupiah(details.price)}`}</p>
                    </div>
*/}
                    <div className="flex flex-col gap-2">
                        <span>
                        <p className="text-slate-400">Brand / Merk</p>
                        <p className="text-slate-700 font-semibold">{details.brand}</p>
                        </span>
                        <span>
                        <p className="text-slate-400">Serial Number</p>
                        <p className="text-slate-700 font-semibold">{details.serialNumber}</p>
                        </span>
                    </div>
                    <div className="flex flex-col gap-2">
                         <span>
                        <p className="text-slate-400">Category</p>
                        <p className="text-slate-700 font-semibold">{details.assetCategory}</p>
                         <span>
                        <p className="text-slate-400">Price</p>
                        <p className="text-slate-700 font-semibold">{details.price}</p>
                        </span>
                        </span>
                        
                    </div>

                </div>

                <Divider>
                    <p className="text-slate-700 font-semibold py-6">Procurement Document</p>
                </Divider>

                <div className="grid grid-cols-2 items-start gap-x-6">
                <div className="flex flex-col gap-2">
                    
                        <span>
                        <p className="text-slate-400">PO Number</p>
                        <p className="text-slate-700 font-semibold">{details.PoNumber}</p>
                        </span>
                        <span>
                        <p className="text-slate-400">BAST Number</p>
                        <p className="text-slate-700 font-semibold">{details.BastNumber}</p>
                        </span>
                        
                        <div>
                             <span>
                        <p className="text-slate-400">Date PO</p>
                        <p className="text-slate-700 font-semibold">{details.datePo}</p>
                        </span>
                            <span>
                        <p className="text-slate-400">Date BAST</p>
                        <p className="text-slate-700 font-semibold">{details.dateBast}</p>
                        </span>

                        </div>
                    </div>
                    </div>
            </div>
        </>
    )
}

export default DetailForm;