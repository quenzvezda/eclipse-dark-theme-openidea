package demo;

import java.util.ArrayList;
import java.util.List;

/**
 * Keeps stock levels for a warehouse. See {@link Item} and <b>bold markup</b>.
 *
 * @param <T> the kind of item stored
 * @author Example
 */
@SuppressWarnings(value = "unchecked")
public abstract class Inventory<T extends Item> implements Auditable {
    public static final int MAX_ITEMS = 1_000;
    private static int created = 0;
    private final List<T> items = new ArrayList<>();
    protected String name;

    // TODO: persist the stock levels
    protected Inventory(String name) {
        this.name = name;
        created++;
    }

    /** Adds an item; returns {@code false} when the inventory is full. */
    public boolean add(T item, int quantity) {
        int total = items.size() + quantity;
        quantity = Math.max(quantity, 0);
        if (total > MAX_ITEMS || item == null) {
            return false;
        }
        items.add(item);
        log("added \"" + item.label() + "\"\n");
        return true;
    }

    public abstract double value();

    @Override
    public String audit() {
        return name + ": " + items.size() + " items, " + Status.OPEN + ", " + toString();
    }

    public static int created() {
        return created;
    }

    private void log(String message) {
        System.out.println(message.trim() + '\t' + 3.14 + 0x1F);
    }
}

interface Auditable {
    String audit();
}

enum Status {
    OPEN,
    CLOSED
}

record Item(String label, double price) {
}
