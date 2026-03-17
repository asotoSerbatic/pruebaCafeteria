import React, { useEffect, useState } from 'react'
import { Product } from '../types'
import { useCatalog } from '../state/catalogContext'
import { Input } from './atomic/Input'
import { Select } from './atomic/Select'
import { Checkbox } from './atomic/Checkbox'
import { Button } from './atomic/Button'
import { useToast } from '../state/toastContext'

type Props = { existing?: Product; onDone?: () => void }

export const ProductForm: React.FC<Props> = ({ existing, onDone }) => {
  const { addProduct, updateProduct, removeProduct } = useCatalog()
  const { showToast } = useToast()
  const [name, setName] = useState(existing?.name ?? '')
  const [category, setCategory] = useState<Product['category']>(existing?.category ?? 'bebida')
  const [hasMilk, setHasMilk] = useState(!!existing?.hasMilk)
  const [hasCaffeineOption, setHasCaffeineOption] = useState(!!existing?.hasCaffeineOption)
  const [canHaveIce, setCanHaveIce] = useState(!!existing?.canHaveIce)
  const [canHaveTemperature, setCanHaveTemperature] = useState(!!existing?.canHaveTemperature)

  useEffect(() => {
    if (existing) {
      setName(existing.name)
      setCategory(existing.category)
      setHasMilk(!!existing.hasMilk)
      setHasCaffeineOption(!!existing.hasCaffeineOption)
      setCanHaveIce(!!existing.canHaveIce)
      setCanHaveTemperature(!!existing.canHaveTemperature)
    }
  }, [existing])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload: Omit<Product, 'id'> = {
      name: name.trim() || 'Sin nombre',
      category,
      hasMilk,
      hasCaffeineOption,
      canHaveIce,
      canHaveTemperature,
    }
    if (existing) {
      updateProduct(existing.id, payload)
      showToast && showToast('Producto actualizado')
    } else {
      addProduct(payload)
      showToast && showToast('Producto añadido')
      setName('')
      setHasMilk(false)
      setHasCaffeineOption(false)
      setCanHaveIce(false)
      setCanHaveTemperature(false)
    }
    onDone?.()
  }

  function onDelete() {
    if (!existing) return
    removeProduct(existing.id)
    showToast && showToast('Producto eliminado')
    onDone?.()
  }

  return (
    <form onSubmit={onSubmit} className="p-2 border rounded space-y-2">
      <div>
        <label htmlFor="product-name" className="block text-sm">Nombre</label>
        <Input id="product-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full" />
      </div>

      <div>
        <label htmlFor="product-category" className="block text-sm">Categoría</label>
        <Select id="product-category" value={category} onChange={(e) => setCategory(e.target.value as any)}>
          <option value="bebida">Bebida</option>
          <option value="comida">Comida</option>
        </Select>
      </div>

      <div className="flex gap-6 items-start">
        {category === 'bebida' ? (
          <>
            <label title="¿Esta bebida puede llevar opción de tipo de leche?" className="flex flex-col items-center text-sm">
              <Checkbox checked={hasMilk} onChange={(e) => setHasMilk(e.target.checked)} />
              <span className="mt-2 text-sm text-center">Tiene opción<br/>leche</span>
            </label>
            <label title="¿Esta bebida puede elegirse descafeinada?" className="flex flex-col items-center text-sm">
              <Checkbox checked={hasCaffeineOption} onChange={(e) => setHasCaffeineOption(e.target.checked)} />
              <span className="mt-2 text-sm text-center">Opción<br/>cafeína</span>
            </label>
            <label title="¿Puede pedirse con hielo?" className="flex flex-col items-center text-sm">
              <Checkbox checked={canHaveIce} onChange={(e) => setCanHaveIce(e.target.checked)} />
              <span className="mt-2 text-sm text-center">Permite<br/>hielo</span>
            </label>
          </>
        ) : (
          <label title="¿Permite seleccionar temperatura al pedir este producto?" className="flex flex-col items-center text-sm">
            <Checkbox checked={canHaveTemperature} onChange={(e) => setCanHaveTemperature(e.target.checked)} />
            <span className="mt-2 text-sm text-center">Permite<br/>temperatura</span>
          </label>
        )}
      </div>

      <div className="flex gap-2">
        {existing && (
          <Button type="button" onClick={onDelete} className="bg-destructive text-destructive-foreground">Eliminar</Button>
        )}

        <Button type="submit">{existing ? 'Guardar' : 'Añadir producto'}</Button>
      </div>
    </form>
  )
}
