class ValidationAgent:
    def validate(self, config: dict):
        # Prevent "Exploding Physics"
        if config['parameters'].get('gravity', 0) > 50:
            config['parameters']['gravity'] = 9.8
            config['explanation'] += " (Note: Gravity adjusted for visual stability)."
        
        # Ensure 3D vectors exist
        if "pos" not in config['initial_state']:
            config['initial_state']['pos'] = [0, 0, 0]
            
        return config