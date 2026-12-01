using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Employee
{
    [ExcelColumnType(CellDataType.EnumText)]
    public string Promotion { get; set; } = string.Empty;
}
