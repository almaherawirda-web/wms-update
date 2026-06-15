// List type
export interface WarehouseFinishedGoods {
  uuid?: string;
  productionNumber?: string;
  sku?: string;
  totalCarton?: number;
  totalPack?: number;
  date?: string;
}

export interface WarehouseFinishedGoodsPallet {
  palletId?: string;
  location?: string;
  coordinate?: string;
  dateIn?: string;
  dateOut?: string;
  carton?: number;
}

// Form type
export interface WarehouseFinishedGoodsForm {
  productionNumber?: string;
  sku?: string;
  totalCarton?: number;
  line?: string;
  pallets?: WarehouseFinishedGoodsFormPallet[];
}

export interface WarehouseFinishedGoodsFormPallet {
  activeCtnTab?: string;
  palletId?: string;
  location?: string;
  coordinate?: string;
  dateIn?: string;
  dateOut?: string;
  cartons?: WarehouseFinishedGoodsFormCartoon[];
}

export interface WarehouseFinishedGoodsFormCartoon {
  cartonId?: string;
  productionTime?: string;
  expiredDate?: string;
  line?: string;
  pack?: number;
  productIds?: WarehouseFinishedGoodsFormProductId[];
}

export interface WarehouseFinishedGoodsFormProductId {
  productId?: string;
}
