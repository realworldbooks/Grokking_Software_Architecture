using After.Domain.Interfaces;
using After.Domain.Models;

namespace After.DataAccess
{
    /// <summary>
    /// ARCHITECTURE NOTE: By isolating SQL logic here, we prevent 
    /// database concerns from "leaking" into the Presentation or 
    /// Business layers.
    /// </summary>
    // Concrete implementation for a SQL database (simulated)
    public class SqlOrderRepository : IOrderRepository
    {
        public Order? GetById(int orderId) { return null; }
        public void Save(Order order) { /* SQL Logic */ }
    }

    public class SqlCustomerRepository : ICustomerRepository
    {
        public Customer GetById(int customerId)
        {
            return new Customer
            {
                Id = customerId,
                Type = "Gold",
                Email = "a@b.com"
            };
        }
    }

    public class SqlItemRepository : IItemRepository
    {
        public Item? GetById(int itemId)
        {
            // Simulate a catalog lookup. Unknown IDs have no authoritative price.
            return itemId switch
            {
                1 => new Item { Id = itemId, Price = 100.0m },
                2 => new Item { Id = itemId, Price = 50.0m },
                _ => null
            };
        }
    }
}