# Greenfield Manual + Autopilot Workflow

Схема показывает рекомендуемый маршрут нового проекта. Стрелки подсказывают
следующий шаг. Этапы можно сочетать или пропускать в пределах поручения.
Ревью планов рекомендовано на всех уровнях риска, включая автономную работу.
При готовых требованиях можно начать с Constitution или PRD.

```mermaid
flowchart TD
  idea["Идея / черновик"] --> grill["/grill-me → analysis/brief.md"]
  grill --> constitution["/constitution"]
  constitution --> writePrd["/write-prd"]
  writePrd --> specInit["/spec-init"]
  specInit --> prd["/prd-to-features"]
  prd --> reviewFeat{"Полезно ревью декомпозиции?"}
  reviewFeat -- "да" --> reviewFeatPlan["/review-feat-plan"]
  reviewFeat -- "нет" --> specDesign["/spec-design"]
  reviewFeatPlan --> specDesign

  specDesign --> foundation{"Нужен executable baseline?"}
  foundation -- "да" --> foundationTasks["/foundation-to-tasks"]
  foundationTasks --> foundationDoctor["Рекомендуется /mb-doctor --strict<br/>foundation/task-queue"]
  foundationDoctor --> foundationExec["/exe + /verify<br/>FT-000 до final gate done"]
  foundationExec --> tasking["/feature-to-tasks FT-001"]
  foundation -- "нет" --> tasking

  tasking --> currentPlan["План FT-001 согласован с текущей Planning Revision"]
  currentPlan --> reviewTasks{"Нужен независимый /review-tasks-plan?"}
  reviewTasks -- "да" --> reviewPlan["Ревью FT-001 и устранение существенных замечаний"]
  reviewTasks -- "нет" --> doctorNeeded
  reviewPlan --> doctorNeeded{"T3, autonomous/autopilot handoff,<br/>or complex T2/foundation/dependency/<br/>stale-doc/risky-link?"}
  doctorNeeded -- "да" --> doctor["/mb-doctor<br/>feature/task-queue"]
  doctorNeeded -- "нет" --> mode
  doctor --> mode{"Как выполнять JSON task queue?"}

  mode -- "Manual" --> exec["/exe<br/>TASK-NNN-TN-FT-NNN-WN"]
  exec --> fastLane{"T0/T1 fast-lane?<br/>explicit owner + compact evidence"}
  fastLane -- "да" --> localDone["Task done<br/>достаточные локальные результаты"]
  fastLane -- "нет / T2-T3 / uncertainty" --> verify["/verify<br/>TASK-NNN-TN-FT-NNN-WN"]
  localDone --> more
  verify -- "остался пробел" --> risk{"Оператор принял результат и риск?"}
  risk -- "да" --> accepted["Закрытие с неполной проверкой<br/>без PASS и verified"]
  risk -- "нет" --> open["Оставить результат открытым"]
  accepted --> sync
  verify -- "подтверждено" --> redTask{"Рекомендуемая смысловая проверка"}
  redTask -- "T3 task" --> redVerify["/red-verify<br/>TASK-NNN-TN-FT-NNN-WN"]
  redTask -- "T2 feature completion" --> redFeature["/red-verify --feature<br/>FT-NNN"]
  redTask -- "нет" --> sync["/mb-sync<br/>boundary when needed"]
  redVerify --> sync
  redFeature --> sync
  sync --> more{"Еще tasks/features?"}
  more -- "следующая task" --> exec
  more -- "следующая feature" --> tasking
  more -- "нет" --> done["Готово"]

  mode -- "Autopilot" --> autopilot["/autopilot"]
  autopilot --> scheduler["Recovery-first sequential scheduler:<br/>resume checkpoint + in_progress; then one task -> execute -> verify -> closure;<br/>red-verify для T3; mb-sync once per wave"]
  scheduler --> terminal{"Queue terminal?"}
  terminal -- "done" --> done
  terminal -- "blocked / failed" --> repair["Исправить findings:<br/>task records / specs"]
  repair --> tasking
```

`/autonomous` ведёт подготовку продукта и при необходимости исполняет
`FT-000`. Готовую продуктовую очередь он передаёт `/autopilot`.
Актуальность плана определяется по его содержанию и ревизии. Отдельный
контекст для каждой фичи и независимое ревью полезны для сложной работы.
При делегировании расчёт нагрузки должен оставлять свободными минимум 10%
полного окна исполнителя после выполнения.

Canonical `/autopilot` and `/autonomous` execution is sequential. Experimental
parallel execution is available only through explicit `--experimental-parallel`
with isolated worktrees/sandboxes and pairwise-disjoint hard
`runtime_context.write_boundary`; advisory `touched_files` does not prove
independence.

Однозначные уточнения спецификации во время реализации вносятся напрямую
в пределах полномочий. Агент сверяет влияние на планы и продолжает работу.
Существенный архитектурный выбор без конкретного принятого решения требует
остановки и вопроса оператору даже в автономном режиме.

Пропуск проверки не равен приёмке. Если существенный пробел остаётся,
закрыть результат можно с явным согласием оператора на неполную проверку
и конкретный риск. Приёмка задачи не заменяет приёмку фичи. При продолжении
агент учитывает уже выполненное и отменённое. В ответе остаётся следующий
рекомендуемый шаг, точка возврата или сообщение о завершении поручения.
