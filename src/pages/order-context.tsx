import type { Order } from "@/models/order";
import { createContext, useContext, useReducer } from "react";

type OrderAction = { type: 'ADD_ORDER', payload: Order }

interface OrderState {
     orderList: Order[]
}

type OrderContextType = {
     state: OrderState,
     dispatch: React.Dispatch<OrderAction>
}

const initialState = {
     orderList: []
}

export const OrderContext = createContext<OrderContextType | null>(null);

const reducer = (state: OrderState, action: OrderAction) => {
     switch (action.type) {
          case 'ADD_ORDER':
               return {
                    ...state,
                    orderList: [...state.orderList, action.payload]
               }
          default:
               return state;
     }
}


export const OrderContextProvider = ({ children }: { children: React.ReactNode }) => {
     const [state, dispatch] = useReducer(reducer, initialState);
     return (
          <OrderContext value={{state, dispatch}}>{children}</OrderContext>
     )
}

export const useOrderContext = () => {
     const context = useContext(OrderContext);
     if (context === null) {
          throw new Error("useOrderContext must be used within a OrderContextProvider");
     }
     return context;
}