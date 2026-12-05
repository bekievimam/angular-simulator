export class Collection<T> {
  private items: T[] = [];
  private currentIndex = 0;

  getAll(): T[] {
    return [...this.items];
  }

  getCurrent(): T | undefined {
    return this.items[this.currentIndex];
  }

  open(items: readonly T[]): void {
    this.items = [...items];
    this.currentIndex = 0;
  }

  removeCurrent(): void {
    this.items.splice(this.currentIndex, 1);
    this.currentIndex = Math.max(0, Math.min(this.currentIndex, this.items.length - 1));
  }

  setCurrent(index: number): boolean {
    if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
      return false;
    }

    this.currentIndex = index;
    return true;
  }
}
