# 10. UML Diagrams

## Use case overview

```mermaid
flowchart LR
    Customer --> Browse
    Customer --> Purchase
    Customer --> Track
    Admin --> ManageCatalog
    Admin --> Reports
```

## Core entities

```mermaid
classDiagram
    class User
    class Product
    class Order
    class OrderItem
    class Category
    User "1" --> "*" Order
    Order "1" --> "*" OrderItem
    Product "1" --> "*" OrderItem
    Category "1" --> "*" Product
```
