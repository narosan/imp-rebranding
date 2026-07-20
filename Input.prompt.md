Pill-shaped call-to-action button, used for primary site actions (book session, confirm payment, view artist).

```jsx
<Button variant="primary" onClick={handleBook}>Marcar Sessão</Button>
<Button variant="secondary" size="sm">Ver Perfil</Button>
```

Variants: `primary` (neon fill, black text — main CTAs), `secondary` (outlined, for use next to a primary button), `ghost` (text-only, low-emphasis links inside content), `on-light` (black fill, for mint content cards). Hover adds the brand's neon glow instead of a drop shadow; press scales down slightly. Pass `icon` for a leading icon (e.g. a Lucide svg).
