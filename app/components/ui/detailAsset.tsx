import { Divider } from "@mui/material";
import { formatRupiah } from "../utils/formatRupiah";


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
                <div>
                    <button onClick={onClick}>Close</button>
                </div>
                <Divider>
                    <p className="text-slate-700 font-semibold py-6">Details Asset</p>
                </Divider>

                <div className="grid grid-cols-2 items-start gap-x-6">
                    <div className="grid grid-cols-[130px_auto_1fr] content-start  gap-x-2 gap-y-2 text-emerald-600">
                        <p>Asset Name</p>
                        <span>:</span>
                        <p>{details.assetName}</p>

                        <p>Serial Number</p>
                        <span>:</span>
                        <p>{details.serialNumber}</p>

                        <p>Asset Code</p>
                        <span>:</span>
                        <p>{details.assetCode}</p>

                        <p>Brand / Merk</p>
                        <span>:</span>
                        <p>{details.brand}</p>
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


                </div>

                <Divider>
                    <p className="text-slate-700 font-semibold py-6">Details Asset</p>
                </Divider>
                <div className="grid grid-cols-[130px_auto_1fr] content-start gap-x-2 gap-y-2  text-emerald-600 ">
                    <p>PO Number</p>
                    <span>:</span>
                    <p>{details.PoNumber}</p>

                    <p>Date PO</p>
                    <span>:</span>
                    <p>{details.datePo}</p>

                     <p>BAST Number</p>
                    <span>:</span>
                     <p>{details.BastNumber}</p>

                    <p>Date BAST</p>
                    <span>:</span>
                     <p>{details.dateBast}</p>
                </div>
            </div>
        </>
    )
}

export default DetailForm;