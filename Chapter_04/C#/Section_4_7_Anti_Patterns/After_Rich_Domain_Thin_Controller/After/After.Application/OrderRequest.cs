// Chapter_04/C#/Section_4_7_Anti_Patterns/After_Rich_Domain_Thin_Controller/After/After.Application/OrderRequest.cs
using System.Collections.Generic;

namespace After.Application
{
    /// <summary>
    /// DTO for the items within a request.
    /// </summary>
    public class OrderItemRequest
    {
        public int ItemId { get; set; }
        public int Quantity { get; set; }
    }

    /// <summary>
    /// The main Request DTO.
    /// </summary>
    public class OrderRequest
    {
        public int CustomerId { get; set; }
        public required List<OrderItemRequest> Items { get; set; }
    }
}