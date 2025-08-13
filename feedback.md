* `style` attribute in HTML pages !
* Use scss structure instead of css inside scss files
* Use global styling instead of duplicating styles for each component  
* No unit tests
* No e2e tests
* Formatting the code
* No application Guards are set / defined
* Translation !
* Service**s** ?!
* Methods and variable names
* Separation of Concerns
  * I recommend using `modules` as folder name for all the modules
  * I recommend using `configurator` as folder name for all the configurator
  * ...
* dependencies update ?!
* Create a full dialog component for image picking -> Do not duplicate code with different parameters, create a dynamic component instead
  * `interaction-game-configurator.component.html`

* **Do not mix terms**  
  * GET methods should return value
    * it is acceptable that GET methods have parameters if needed
  * SET methods should set values
* **Never commit `console.log`**


##Angular Best Practices

**Components**
* Before starting to code, identify smart vs. dummy components or container vs presentational components.
* The component should deal with ONLY display logic.
* **Avoid logic in templates, it should talk to a model variable that is updated by logic in typescript file.**
* Prefixing component selectors
  * `<app name>-<component selector>` for application-wide components available in core and shared modules.
  * `<app name>-<feature name>-<component selector>` for feature module components.
* Always use `@Input()` or `@Output()`, don’t declare them in `@Component` tag as it’s not recommended.
* Maintain Immutability when passing data to child components. This will ensure that with reference bugs that are hard to find in JavaScript will 
  not happen.
* Safe Navigation Operator example `*ngIf = “products.length”` will fail if products is null/undefined, use `“products?.length“`

Class – Component/Service/Directives/Pipes/Interceptors etc
* The class name and file name should be the same. eg product-list.component will have class as ProductListComponent.
* Use Angular guidelines for suffixes such as Component, Service, etc.
* The class name is PascalCase.
* Class variables/attributes/properties are camelCase.
* Class methods are camelCase.
* Observable type variable names should suffix $ in its name.
* Constant names are UPPER_CASE with an underscore between each word.
* Class member sequence (Note variables/methods are public by default in TypeScript)
  * private variables
  * public properties
  * public methods
  * private methods
* Declare actual type used to keep application TypeSafe. DON’T use any until the real type is unknown.
* Always mark services as injectable
* Services are singleton by default
* Services, if declared as a provider in a lazily loaded feature module
  * Needs caution as you may end up having multiple instances.
  * Multiple instances may be needed at times but that should be the vision rather than an oversight.
* Consider caching your request results
* Service should contain all business and data manipulation Logic
  * No long methods/functions
  * Methods should be readable
  * It should follow the single responsibility principle
  * The cyclomatic complexity of the method should be low.
* Follow DRY (Don't Repeat Yourself)
  * If there is a code available, similar or few changed lines of code that duplicates same code needs refactoring
  * There should be only one copy of code if several implementations are needed it should be changed to apply DRY.
* Replace magic strings with constants (code reuse)
* Variable/method names should well define what it is doing or used for.
* Consider caching your request results.
* Use barrels to reduce the number of imports.
* Use Aliases for imports as we do with @shared, @core to have smaller imports


##Code review checklist
**General**
- [ ] Are all vars used somewhere?
- [ ] Do the vars have properly cased, and meaningful names?
- [ ] Style looks appropriate
- [ ] No unnecessarily duplicated logic
- [ ] Code intent is clear upon initial reading
- [ ] Any code that isn't clear, but is needed, has an effective comment
- [ ] Are method calls or attribute lookups every called on entities that could be undefined/null?
- [ ] The functions can appropriately handle unexpected inputs.
- [ ] Commented *code* has been removed (comments themselves are fine).
- [ ] There are tests for the proposed functionality (if not, there's a good reason)
- [ ] You've actually read the tests, and have a sense of what's being tested and what isn't. (or this is n/a)

**Angular Specific**

- [ ] View logic is non-existant or minimal
- [ ] Among the rendering logic, there are no good candidates to be extracted into a filter
- [ ] Among the controller logic, there are no good candidates to be extracted into a service
- [ ] Among all the logic, there are no good candidates to be extracted into a directive
- [ ] No unneeded components were created.

**Final Checks**
- [ ] It has indeed passed build tests before getting merged
- [ ] It does what the description says it does
- [ ] Any technical debt has been added to the log.
  
**Testing**
- [ ] All the test cases are covered with UT.
- [ ] All e2e test are written and running green.
- [ ] No VRTs after your code changes {VRT = Visual Regression Tests}.
