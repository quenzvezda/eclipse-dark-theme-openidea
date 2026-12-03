using System;
using System.Collections.Generic;

namespace Demo
{
    /// <summary>Keeps stock levels for a warehouse.</summary>
    /// <typeparam name="T">The kind of item stored.</typeparam>
    [Serializable]
    public abstract class Inventory<T> : IAuditable where T : Item
    {
        public const int MaxItems = 1_000;
        private static int _created;
        private readonly List<T> _items = new();
        protected string Name { get; }

        // TODO: persist the stock levels
        protected Inventory(string name)
        {
            Name = name;
            _created++;
        }

        public bool Add(T item, int quantity)
        {
            var total = _items.Count + quantity;
            if (total > MaxItems || item is null)
            {
                return false;
            }
            _items.Add(item);
            Log($"added \"{item.Label}\"\n");
            return true;
        }

        public abstract double Value();

        public string Audit() => $"{Name}: {_items.Count} items, {Status.Open}";

        public static int Created() => _created;

        private static void Log(string message) => Console.WriteLine(message.Trim() + '\t' + 3.14);
    }

    public interface IAuditable
    {
        string Audit();
    }

    public enum Status { Open, Closed }

    public record Item(string Label, double Price);
}
