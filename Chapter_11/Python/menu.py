import json
import os
import sys
import importlib
import asyncio
import inspect

def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

def main():
    # Get the directory where this script is located
    script_dir = os.path.dirname(os.path.abspath(__file__))
    config_path = os.path.join(script_dir, 'examples.json')

    # BULLETPROOF CHECK: Does the config file exist?
    if not os.path.exists(config_path):
        print(f"[ERROR] {config_path} not found!")
        return

    with open(config_path, 'r') as f:
        examples = json.load(f)

    while True:
        clear_screen() 
        print("=== Grokking Software Architecture Chapter 11.4: Python Examples ===\n")

        # Sort keys numerically for a clean menu
        keys = sorted(examples.keys(), key=lambda x: int(x))
        for key in keys: 
            print(f"{key}. {examples[key]['name']}")

        print("\nType 'exit' to quit.")
        choice = input("\nEnter your choice: ").strip()

        if choice.lower() == 'exit':
            break

        if choice in examples:
            selected = examples[choice]
            clear_screen() 
            print(f"--- Running {selected['name']} ---\n")

            try:
                # Add the script directory to sys.path so imports work
                if script_dir not in sys.path:
                    sys.path.insert(0, script_dir)
                
                module = importlib.import_module(selected['path'])
                demo_class = getattr(module, 'Demo', None)

                if demo_class:
                    # We check for the specific run_async method we created in the Demo
                    if hasattr(demo_class, 'run_async'):
                        asyncio.run(demo_class.run_async())
                    elif hasattr(demo_class, 'run'):
                        if inspect.iscoroutinefunction(demo_class.run):
                            asyncio.run(demo_class.run())
                        else:
                            demo_class.run()
                    else:
                        print(f"[ERROR] Could not find method 'run_async' or 'run' in {selected['path']}")
                else:
                    print(f"[ERROR] Could not find class 'Demo' in {selected['path']}")

            except Exception as e:
                print(f"[ERROR] Execution failed: {str(e)}")
            
            input("\nPress Enter to return to the main menu...")
        else:
            input("Invalid choice. Press Enter to try again...")

if __name__ == "__main__":
    main()