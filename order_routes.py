from fastapi import APIRouter,status,Depends,HTTPException
from sqlalchemy.orm import Session
from fastapi_jwt_auth import AuthJWT
from models import User, Order
from schemas import  OrderModel
from database import get_db
from fastapi.encoders import jsonable_encoder
from schemas import OrderStatusModel
from sqlalchemy.orm import Session
from fastapi_jwt_auth.exceptions import MissingTokenError, InvalidHeaderError


order_router = APIRouter()


# Custom dependency to handle JWT initialization errors
def get_jwt(authorize: AuthJWT = Depends()) -> AuthJWT:
    """Dependency that safely returns AuthJWT instance, handling header errors."""
    return authorize


@order_router.get("/")
def get_orders(Authorize: AuthJWT = Depends()):
    try:
        Authorize.jwt_required()
    except MissingTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing access token"
        )

    user = Authorize.get_jwt_subject()
    return {"message": f"Orders for user {user}"}



@order_router.post('/order',status_code=status.HTTP_201_CREATED)
async def place_an_order(order:OrderModel,Authorize:AuthJWT=Depends(), db:Session=Depends(get_db)):
    """
        ## Placing an Order
        This requires the following
        - quantity : integer
        - pizza_size: str
    
    """


    try:
        Authorize.jwt_required()

    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing token"
        )

    current_user=Authorize.get_jwt_subject()

    user=db.query(User).filter(User.username==current_user).first()


    new_order=Order(
        pizza_size=order.pizza_size,
        quantity=order.quantity
    )

    new_order.user=user

    db.add(new_order)

    db.commit()


    response={
        "pizza_size":new_order.pizza_size,
        "quantity":new_order.quantity,
        "id":new_order.id,
        "order_status":new_order.order_status
    }

    return jsonable_encoder(response)


@order_router.get('/orders')
async def list_all_orders(Authorize:AuthJWT=Depends(),db:Session=Depends(get_db)):
    """
        ## List all orders
        This lists all  orders made. It can be accessed by superusers
        
    
    """


    try:
        Authorize.jwt_required()
    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing token"
        )

    current_user=Authorize.get_jwt_subject()

    user=db.query(User).filter(User.username==current_user).first()

    if user.is_staff:
        orders=db.query(Order).all()

        return jsonable_encoder(orders)

    raise  HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
            detail="You are not a superuser"
        )


@order_router.get('/orders/{id}')
async def get_order_by_id(id:int,Authorize:AuthJWT=Depends(),db:Session=Depends(get_db)):
    """
        ## Get an order by its ID
        This gets an order by its ID and is only accessed by a superuser
        

    """


    try:
        Authorize.jwt_required()
    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing token"
        )

    user=Authorize.get_jwt_subject()

    current_user=db.query(User).filter(User.username==user).first()

    if current_user.is_staff:
        order=db.query(Order).filter(Order.id==id).first()

        return jsonable_encoder(order)

    raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not alowed to carry out request"
        )

@order_router.get('/user/orders')
async def get_user_orders(Authorize:AuthJWT=Depends(),db:Session=Depends(get_db)):
    """
        ## Get a current user's orders
        This lists the orders made by the currently logged in users
    
    """


    try:
        Authorize.jwt_required()
    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing token"
        )

    user=Authorize.get_jwt_subject()


    current_user=db.query(User).filter(User.username==user).first()

    return jsonable_encoder(current_user.orders)


#############################################################################################


@order_router.get('/user/order/{id}/')
async def get_specific_order(id:int,Authorize:AuthJWT=Depends(),db:Session=Depends(get_db)):
    """
        ## Get a specific order by the currently logged in user
        This returns an order by ID for the currently logged in user
    
    """


    try:
        Authorize.jwt_required()
    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing token"
        )

    subject=Authorize.get_jwt_subject()

    current_user=db.query(User).filter(User.username==subject).first()

    orders=current_user.orders

    for o in orders:
        if o.id == id:
            return jsonable_encoder(o)
    
    raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
        detail="No order with such id"
    )


@order_router.put('/order/update/{id}/')
async def update_order(id:int,order:OrderModel,Authorize:AuthJWT=Depends(),db:Session=Depends(get_db)):
    """
        ## Updating an order
        This udates an order and requires the following fields
        - quantity : integer
        - pizza_size: str
    
    """

    try:
        Authorize.jwt_required()

    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid or missing token")

    order_to_update=db.query(Order).filter(Order.id==id).first()

    order_to_update.quantity=order.quantity
    order_to_update.pizza_size=order.pizza_size

    db.commit()


    response={
                "id":order_to_update.id,
                "quantity":order_to_update.quantity,
                "pizza_size":order_to_update.pizza_size,
                "order_status":order_to_update.order_status,
            }

    return jsonable_encoder(order_to_update)

    
@order_router.patch("/order/update/{id}/")
def update_order_status(
    id: int,
    order: OrderStatusModel,
    db: Session = Depends(get_db),
    Authorize: AuthJWT = Depends()
):
    """
    ## Update an order's status
    This endpoint updates an order's status.
    Only staff users are allowed.
    """

    # 🔐 JWT validation
    try:
        Authorize.jwt_required()
    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing token"
        )

    # 👤 Get current user
    username = Authorize.get_jwt_subject()
    current_user = db.query(User).filter(User.username == username).first()

    if not current_user or not current_user.is_staff:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )

    # 🍕 Fetch order
    order_to_update = db.query(Order).filter(Order.id == id).first()

    if not order_to_update:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found"
        )

    # 🔄 Update order status
    order_to_update.order_status = order.order_status
    db.commit()
    db.refresh(order_to_update)

    response = {
        "id": order_to_update.id,
        "quantity": order_to_update.quantity,
        "pizza_size": order_to_update.pizza_size,
        "order_status": order_to_update.order_status,
    }

    return jsonable_encoder(response)


@order_router.delete('/order/delete/{id}/',status_code=status.HTTP_204_NO_CONTENT)
async def delete_an_order(id:int,Authorize:AuthJWT=Depends(),db:Session=Depends(get_db)):

    """
        ## Delete an Order
        This deletes an order by its ID
    """

    try:
        Authorize.jwt_required()

    except (MissingTokenError, InvalidHeaderError, Exception):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid or missing token")


    order_to_delete=db.query(Order).filter(Order.id==id).first()

    db.delete(order_to_delete)

    db.commit()

    return order_to_delete



