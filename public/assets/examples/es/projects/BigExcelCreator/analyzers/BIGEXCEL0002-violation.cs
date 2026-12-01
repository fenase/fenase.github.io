using BigExcelCreator.ClassAttributes;

public class Employee
{
    [ExcelColumnOrder(0)] public int Id { get; set; }
    [ExcelColumnOrder(0)] public string Name { get; set; } = string.Empty;
}
