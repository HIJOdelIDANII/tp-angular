# CV Component Data Flow - Beginner's Guide

## Overview

The CV recruitment platform consists of **4 components** that work together:

- **cv** (parent/container)
- **liste** (displays list of CVs)
- **item** (displays one CV card)
- **detail** (displays selected CV details)

---

## Component Architecture

```
cv (parent)
├── liste (child)
│   └── item (grandchild) - one for each CV
└── detail (child)
```

---

## How Data Flows

### 1. **Parent to Child: Passing Data DOWN with `[input]`**

The **cv** component stores all the data and passes it down to child components.

#### In cv.component.ts:

```typescript
cvs = signal<Cv[]>([...]);           // List of all CVs
selectedCv = signal<Cv | null>(null); // Currently selected CV
```

#### In cv.component.html:

```html
<app-liste [cvs]="cvs()" (cvSelected)="onCvSelected($event)"></app-liste> <app-detail [cv]="selectedCv()"></app-detail>
```

**What's happening:**

- `[cvs]="cvs()"` - Sends the entire array of CVs to the **liste** component
- `[cv]="selectedCv()"` - Sends the selected CV to the **detail** component
- Square brackets `[ ]` mean "input" - data going FROM parent TO child

---

### 2. **Child to Parent: Sending Events UP with `(output)`**

When a user clicks on a CV card, the child component needs to tell the parent "Hey, this CV was selected!"

#### In liste.component.ts:

```typescript
cvs = input<Cv[]>([]);                    // Receives data from parent
@Output() cvSelected = new EventEmitter<Cv>(); // Sends events to parent

onSelectCv(cv: Cv) {
  this.cvSelected.emit(cv);  // Send the selected CV back to parent
}
```

#### In liste.component.html:

```html
<app-item [cv]="cv" (click)="onSelectCv(cv)"></app-item>
```

**What's happening:**

- User clicks on an item
- `onSelectCv()` method is called
- It **emits** the CV using `cvSelected.emit(cv)`
- Parent receives it via `(cvSelected)="onCvSelected($event)"`
- Parentheses `( )` mean "output" - events going FROM child TO parent

---

### 3. **Parent Receives and Updates**

#### In cv.component.ts:

```typescript
onCvSelected(cv: Cv) {
  this.selectedCv.set(cv);  // Update the signal with selected CV
}
```

**What's happening:**

- Parent receives the CV from the child
- Updates `selectedCv` signal
- Since `detail` component receives `[cv]="selectedCv()"`, it automatically updates!

---

## Complete Data Flow Example

Let's trace what happens when you click on a CV:

1. **User clicks** on a CV card in `item` component
2. **item** triggers `(click)` event → calls `onSelectCv(cv)` in **liste**
3. **liste** emits event: `cvSelected.emit(cv)`
4. **cv** (parent) receives event via `(cvSelected)="onCvSelected($event)"`
5. **cv** updates signal: `selectedCv.set(cv)`
6. **detail** component's input `[cv]="selectedCv()"` automatically gets new value
7. **detail** displays the selected CV information

---

## Key Concepts

### Signals (Angular 19)

```typescript
cvs = signal<Cv[]>([...]);     // Create a signal
cvs()                           // Read the signal (get value)
cvs.set([...])                  // Update the signal
```

Signals are reactive - when they change, Angular automatically updates the UI.

### Input (Parent → Child)

```typescript
// In child component:
cvs = input<Cv[]>([]);

// In parent template:
<app-liste [cvs]="cvs()"></app-liste>
```

Use `[ ]` to pass data from parent to child.

### Output (Child → Parent)

```typescript
// In child component:
@Output() cvSelected = new EventEmitter<Cv>();

// In parent template:
<app-liste (cvSelected)="onCvSelected($event)"></app-liste>
```

Use `( )` to listen for events from child to parent.

---

## Visual Summary

```
┌─────────────────────────────────────────────┐
│           cv (Parent Component)             │
│                                             │
│  cvs = signal([cv1, cv2, cv3])             │
│  selectedCv = signal(null)                  │
│                                             │
│  onCvSelected(cv) {                        │
│    selectedCv.set(cv)  ← Updates signal    │
│  }                                          │
└──────────┬─────────────────────┬────────────┘
           │                     │
     [cvs]="cvs()"        [cv]="selectedCv()"
           │                     │
           ↓                     ↓
   ┌───────────────┐    ┌───────────────┐
   │    liste      │    │    detail     │
   │               │    │               │
   │ Receives: cvs │    │ Receives: cv  │
   │ Sends: event  │    │               │
   └───────┬───────┘    └───────────────┘
           │
    (cvSelected)="..."
           │
           ↑
    cvSelected.emit(cv)
           │
     ┌─────────────┐
     │    item     │
     │             │
     │ Receives: cv│
     └─────────────┘
```

---

## Remember

- **Square brackets `[ ]`** = Input (data going down to child)
- **Parentheses `( )`** = Output (events going up to parent)
- **Signals** = Reactive data that auto-updates the UI
- **EventEmitter** = Sends custom events from child to parent
- **$event** = Special variable containing the emitted data
