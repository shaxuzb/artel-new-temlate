import { ENCASHMENTSTATUS } from "./encashmentStatus";
import { PRODUCTSTATUS } from "./productStatus";

interface ProductstatusType {
  id: number;
  name: string;
  color: string;
}
const productstatus: ProductstatusType[] = [
  {
    id: PRODUCTSTATUS.ACCEPTED.id,
    name: PRODUCTSTATUS.ACCEPTED.name,
    color: PRODUCTSTATUS.ACCEPTED.color,
  },
  {
    id: PRODUCTSTATUS.CANCELED.id,
    name: PRODUCTSTATUS.CANCELED.name,
    color: PRODUCTSTATUS.CANCELED.color,
  },
  {
    id: PRODUCTSTATUS.CREATED.id,
    name: PRODUCTSTATUS.CREATED.name,
    color: PRODUCTSTATUS.CREATED.color,
  },
  {
    id: PRODUCTSTATUS.IN_STOCK.id,
    name: PRODUCTSTATUS.IN_STOCK.name,
    color: PRODUCTSTATUS.IN_STOCK.color,
  },
  {
    id: PRODUCTSTATUS.IN_TRANSIT.id,
    name: PRODUCTSTATUS.IN_TRANSIT.name,
    color: PRODUCTSTATUS.IN_TRANSIT.color,
  },
  {
    id: PRODUCTSTATUS.RECEIVED.id,
    name: PRODUCTSTATUS.RECEIVED.name,
    color: PRODUCTSTATUS.RECEIVED.color,
  },
  {
    id: PRODUCTSTATUS.SENT.id,
    name: PRODUCTSTATUS.SENT.name,
    color: PRODUCTSTATUS.SENT.color,
  },
  {
    id: PRODUCTSTATUS.SOLD.id,
    name: PRODUCTSTATUS.SOLD.name,
    color: PRODUCTSTATUS.SOLD.color,
  },
];

const encashmentStatus: ProductstatusType[] = [
  {
    id: ENCASHMENTSTATUS.ACCEPTED.id,
    name: ENCASHMENTSTATUS.ACCEPTED.name,
    color: ENCASHMENTSTATUS.ACCEPTED.color,
  },
  {
    id: ENCASHMENTSTATUS.CREATED.id,
    name: ENCASHMENTSTATUS.CREATED.name,
    color: ENCASHMENTSTATUS.CREATED.color,
  },
  {
    id: ENCASHMENTSTATUS.SENT.id,
    name: ENCASHMENTSTATUS.SENT.name,
    color: ENCASHMENTSTATUS.SENT.color,
  },
];

export { productstatus, encashmentStatus };
