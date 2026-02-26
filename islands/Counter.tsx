import { Signal, useSignal, useSignalEffect } from '@preact/signals'
import { Button } from '../components/Button.tsx'
import { useEffect } from 'preact/hooks'

interface CounterProps {
	count: Signal<number>
}

export default function Counter(props: CounterProps) {
	const result = useSignal('') // Store fetch result

	useEffect(() => {
		fetch('http://localhost:5173/api/test')
			.then((res) => res.text())
			.then((data) => result.value = data)
			.catch((err) => console.error(err))
	}, [])

	useSignalEffect(() => {
		if (props.count.value > 5) { // Triggers only on count.value change
			fetch('http://localhost:5173/api/test')
				.then((res) => res.text())
				.then((data) => result.value = data)
				.catch((err) => console.error(err))
		}
	})

	return (
		<div class='flex gap-8 py-6'>
			<Button id='decrement' onClick={() => props.count.value -= 2}>
				-2
			</Button>
			<p class='text-3xl tabular-nums'>{props.count} | {result}</p>
			<Button id='increment' onClick={() => props.count.value += 2}>
				+2
			</Button>
		</div>
	)
}
